'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Sparkles,
  RefreshCw,
  Search,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ExternalLink,
  Copy,
  Check,
  Phone,
  MessageSquarePlus,
  Users,
  MapPin,
  Calendar,
  ArrowRight,
  FileText,
  Building2,
  Filter,
  TrendingUp,
  Send,
  X,
  UserCheck,
  Layers,
  Flame,
  Eye,
  Download,
  CreditCard,
  ShieldCheck,
} from 'lucide-react';
import { ConfirmBookingModal } from '@/components/itinerary/confirm-booking-modal';

export interface SalesLeadRow {
  zohoLeadId: string;
  inquiryId: string;
  hasInquiryId: boolean;
  fullName: string;
  phone: string;
  email: string;
  ownerName: string;
  ownerEmail: string;
  destination: string;
  status: string;
  leadSource: string;
  travelStartDate: string;
  travelEndDate: string;
  daysUntilTravel: number | null;
  isUrgentDeparture: boolean;
  noOfDays: number;
  noOfNights: number;
  guests: number;
  quotedAmount: number;
  advancePaid: number;
  balancePending: number;
  paymentStage: string;
  modifiedTime: string | null;
  createdTime: string | null;
  hoursSinceUpdate: number;
  isStale24h: boolean;
  isOverdue48h: boolean;
  needsQuote: boolean;
  isClosedOrBooked: boolean;
  totalViews: number;
  lastViewedAt: string | null;
  isHotLead: boolean;
  itineraries: Array<{
    id: string;
    slug: string;
    url: string;
    title: string;
    destination: string;
    optionNumber: number;
    finalQuotationAmount: number | null;
    advanceAmountPaid: number;
    paymentStage: string;
    isHandedOver: boolean;
    updatedAt: string | null;
    viewCount?: number;
    lastViewedAt?: string | null;
  }>;
  opsStatus: string | null;
  isHandedOver: boolean;
}

export interface SalesOwnerStat {
  ownerName: string;
  total: number;
  needsQuote: number;
  stale24h: number;
  quoted: number;
  handedOver: number;
}

export interface RecentItinerarySummary {
  id: string;
  slug: string;
  url: string;
  title: string;
  destination: string;
  travelerName: string;
  inquiryId: string;
  optionNumber: number;
  days: number;
  nights: number;
  finalQuotationAmount: number | null;
  paymentStage: string;
  isHandedOver: boolean;
  updatedAt: string | null;
  viewCount?: number;
  lastViewedAt?: string | null;
}

interface SalesDashboardProps {
  onOpenGenerator: (inquiryIdToLoad?: string) => void;
  onSessionExpired?: () => void;
}

const ZOHO_STATUS_OPTIONS = [
  'New',
  'Contacted',
  'Proposal Sent',
  'Follow Up',
  'Negotiation',
  'Booked',
  'Lost',
];

const QUICK_NOTE_TEMPLATES = [
  'Called client — discussed trip requirements and shared proposal on WhatsApp.',
  'Client requested revised hotel / pricing option. Updating quote.',
  'Follow-up call done — client reviewing with family, callback scheduled tomorrow.',
  'Booking verbally confirmed — awaiting token / advance bank transfer.',
];

function formatRelativeHours(hours: number): string {
  if (hours < 1) return 'Just now';
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ${hours % 24}h ago`;
}

function formatViewedAgo(isoDate: string | null | undefined): string {
  if (!isoDate) return '';
  const mins = Math.max(0, Math.round((Date.now() - new Date(isoDate).getTime()) / (1000 * 60)));
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function formatINR(amount: number | null | undefined): string {
  if (!amount || amount <= 0) return '—';
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function SalesDashboard({ onOpenGenerator, onSessionExpired }: SalesDashboardProps) {
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [visibleLimit, setVisibleLimit] = useState<number>(50);
  const [zohoTotalCount, setZohoTotalCount] = useState<number | null>(null);

  const [leads, setLeads] = useState<SalesLeadRow[]>([]);
  const [recentItineraries, setRecentItineraries] = useState<RecentItinerarySummary[]>([]);

  const owners = useMemo<SalesOwnerStat[]>(() => {
    const ownerMap = new Map<string, SalesOwnerStat>();
    for (const l of leads) {
      if (!ownerMap.has(l.ownerName)) {
        ownerMap.set(l.ownerName, {
          ownerName: l.ownerName,
          total: 0,
          needsQuote: 0,
          stale24h: 0,
          quoted: 0,
          handedOver: 0,
        });
      }
      const stat = ownerMap.get(l.ownerName)!;
      stat.total++;
      if (l.needsQuote) stat.needsQuote++;
      if (l.isStale24h) stat.stale24h++;
      if (l.itineraries.length > 0 && !l.isHandedOver) stat.quoted++;
      if (l.isHandedOver) stat.handedOver++;
    }
    return Array.from(ownerMap.values()).sort((a, b) => b.total - a.total);
  }, [leads]);

  const metrics = useMemo(() => ({
    totalLeads: leads.length,
    needsQuoteCount: leads.filter(l => l.needsQuote).length,
    stale24hCount: leads.filter(l => l.isStale24h).length,
    overdue48hCount: leads.filter(l => l.isOverdue48h).length,
    quotesSentCount: leads.filter(l => l.itineraries.length > 0 && !l.isHandedOver).length,
    handedOverCount: leads.filter(l => l.isHandedOver).length,
    hotLeadsCount: leads.filter(l => l.isHotLead).length,
    urgentDepartureCount: leads.filter(l => l.isUrgentDeparture).length,
    totalPipelineValue: leads
      .filter(l => !l.isClosedOrBooked)
      .reduce((sum, l) => sum + (l.quotedAmount || 0), 0),
    totalAdvanceCollected: leads.reduce((sum, l) => sum + (l.advancePaid || 0), 0),
  }), [leads]);

  // Filters
  const [activeSubTab, setActiveSubTab] = useState<'pipeline' | 'proposals'>('pipeline');
  const [quickFilter, setQuickFilter] = useState<
    'all' | 'needs_quote' | 'stale' | 'quoted' | 'handed_over' | 'hot' | 'urgent'
  >('all');
  const [selectedOwner, setSelectedOwner] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [dateRangeFilter, setDateRangeFilter] = useState<'all' | 'today' | '7d' | '30d' | 'upcoming'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Quick Zoho Action State
  const [updatingStatusLeadId, setUpdatingStatusLeadId] = useState<string | null>(null);
  const [noteModalLead, setNoteModalLead] = useState<SalesLeadRow | null>(null);
  const [noteTitle, setNoteTitle] = useState<string>('Sales Follow-up Log');
  const [noteContent, setNoteContent] = useState<string>('');
  const [submittingNote, setSubmittingNote] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  // Razorpay Payment Link Modal State
  const [payModalLead, setPayModalLead] = useState<SalesLeadRow | null>(null);
  const [payTotalAmount, setPayTotalAmount] = useState<string>('');
  const [payLinkAmount, setPayLinkAmount] = useState<string>('');
  const [payType, setPayType] = useState<'advance' | 'balance' | 'full'>('advance');
  const [paySendEmail, setPaySendEmail] = useState<boolean>(true);
  const [generatingPayLink, setGeneratingPayLink] = useState<boolean>(false);
  const [generatedPayResult, setGeneratedPayResult] = useState<{
    shortUrl: string;
    emailSent: boolean;
    emailError?: string | null;
  } | null>(null);
  const [paySelectedOption, setPaySelectedOption] = useState<number>(1);

  // Confirm Payment (Manual Bank Transfer -> Convert Lead & Handover to Ops) Modal State
  const [confirmLead, setConfirmLead] = useState<SalesLeadRow | null>(null);
  const [confirmOptions, setConfirmOptions] = useState<any[]>([]);
  const [loadingConfirmOptions, setLoadingConfirmOptions] = useState<string | null>(null);

  // Quick / Random Manual Payment Link Modal State
  const [quickPayOpen, setQuickPayOpen] = useState<boolean>(false);
  const [quickPayName, setQuickPayName] = useState<string>('');
  const [quickPayEmail, setQuickPayEmail] = useState<string>('');
  const [quickPayPhone, setQuickPayPhone] = useState<string>('');
  const [quickPayDesc, setQuickPayDesc] = useState<string>('Custom Trip Payment');
  const [quickPayAmount, setQuickPayAmount] = useState<string>('');
  const [quickPaySendEmail, setQuickPaySendEmail] = useState<boolean>(true);
  const [quickPayLoading, setQuickPayLoading] = useState<boolean>(false);
  const [quickPayResult, setQuickPayResult] = useState<{ shortUrl: string; emailSent: boolean } | null>(null);

  const handleGenerateQuickPayLink = async (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(quickPayAmount);
    if (!quickPayName.trim() || !Number.isFinite(amt) || amt < 1) {
      showToast('error', 'Enter client name and valid amount.');
      return;
    }
    setQuickPayLoading(true);
    try {
      const res = await fetch('/api/sales/payment-link', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-sales-token': getSalesToken(),
        },
        body: JSON.stringify({
          isManualQuickLink: true,
          fullName: quickPayName.trim(),
          email: quickPayEmail.trim(),
          phone: quickPayPhone.trim(),
          destination: quickPayDesc.trim() || 'Wanderphilia Trip',
          totalAmount: amt,
          linkAmount: amt,
          paymentType: 'advance',
          sendEmail: quickPaySendEmail && Boolean(quickPayEmail.trim()),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to create quick payment link.');
      }
      setQuickPayResult({ shortUrl: data.shortUrl, emailSent: Boolean(data.emailSent) });
      showToast('success', 'Quick Razorpay Payment Link created!');
    } catch (err: any) {
      showToast('error', err?.message || 'Could not create quick payment link.');
    } finally {
      setQuickPayLoading(false);
    }
  };

  const showToast = useCallback((type: 'success' | 'error', text: string) => {
    setToastMsg({ type, text });
    setTimeout(() => setToastMsg(null), 4000);
  }, []);

  const getSalesToken = () => {
    if (typeof window === 'undefined') return '';
    return (
      localStorage.getItem('wanderphilia_sales_token') ||
      sessionStorage.getItem('wanderphilia_sales_token') ||
      ''
    );
  };

  const [error, setError] = useState<string | null>(null);
  const [zohoConnected, setZohoConnected] = useState<boolean>(true);
  const [zohoError, setZohoError] = useState<string | null>(null);
  const [syncedAt, setSyncedAt] = useState<string | null>(null);

  const fetchDashboardData = useCallback(
    async (isManualRefresh = false) => {
      if (isManualRefresh) setRefreshing(true);
      else setLoading(true);
      setError(null);

      try {
        const token = getSalesToken();
        const res = await fetch('/api/sales/dashboard', {
          headers: {
            'x-sales-token': token,
          },
          cache: 'no-store',
        });

        if (res.status === 401) {
          if (onSessionExpired) onSessionExpired();
          return;
        }

        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.error || 'Failed to load Sales Dashboard.');
        }

        setZohoConnected(Boolean(data.zohoConnected));
        setZohoError(data.zohoError || null);
        if (typeof data.zohoTotalCount === 'number') {
          setZohoTotalCount(data.zohoTotalCount);
        }

        setLeads(data.leads || []);
        setRecentItineraries(data.recentItineraries || []);
        setSyncedAt(data.syncedAt || new Date().toISOString());
      } catch (err: any) {
        setError(err?.message || 'Unable to load dashboard.');
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [onSessionExpired]
  );

  useEffect(() => {
    fetchDashboardData(false);
  }, [fetchDashboardData]);

  const handleUpdateZohoStatus = async (lead: SalesLeadRow, newStatus: string) => {
    if (!newStatus || newStatus === lead.status) return;
    setUpdatingStatusLeadId(lead.zohoLeadId);
    try {
      const res = await fetch('/api/sales/zoho-action', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-sales-token': getSalesToken(),
        },
        body: JSON.stringify({
          action: 'update_status',
          leadId: lead.zohoLeadId,
          leadStatus: newStatus,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to update Zoho status.');
      }
      setLeads(prev =>
        prev.map(item =>
          item.zohoLeadId === lead.zohoLeadId
            ? { ...item, status: newStatus, hoursSinceUpdate: 0, isStale24h: false, isOverdue48h: false }
            : item
        )
      );
      showToast('success', `${lead.fullName} updated to "${newStatus}" in Zoho CRM.`);
    } catch (err: any) {
      showToast('error', err?.message || 'Could not update Zoho status.');
    } finally {
      setUpdatingStatusLeadId(null);
    }
  };

  const handleSubmitZohoNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteModalLead || !noteContent.trim()) return;
    setSubmittingNote(true);
    try {
      const res = await fetch('/api/sales/zoho-action', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-sales-token': getSalesToken(),
        },
        body: JSON.stringify({
          action: 'add_note',
          leadId: noteModalLead.zohoLeadId,
          title: noteTitle.trim() || 'Sales Follow-up Log',
          content: noteContent.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to add note in Zoho CRM.');
      }
      showToast('success', `Follow-up note logged to Zoho CRM for ${noteModalLead.fullName}.`);
      setNoteModalLead(null);
      setNoteContent('');
      fetchDashboardData(true);
    } catch (err: any) {
      showToast('error', err?.message || 'Could not save Zoho note.');
    } finally {
      setSubmittingNote(false);
    }
  };

  const handleWhatsAppShare = (lead: SalesLeadRow, waPhone: string) => {
    const primary = lead.itineraries[0];
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://wanderphilia.com';
    const message = primary
      ? `Hi ${lead.fullName},\n\nHere is your curated *${lead.destination}* travel itinerary from *Wanderphilia*:\n${origin}${primary.url}\n\nPlease review the day-wise plan, stays, and pricing. Let me know when we can connect to finalize!`
      : `Hi ${lead.fullName},\n\nGreetings from *Wanderphilia*! Thank you for your inquiry (${lead.inquiryId}) for *${lead.destination}*. I am preparing your customized itinerary and will share the proposal shortly.`;

    const waUrl = `https://wa.me/${waPhone}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    // Non-blocking background log to Zoho CRM Notes
    fetch('/api/sales/zoho-action', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-sales-token': getSalesToken(),
      },
      body: JSON.stringify({
        action: 'add_note',
        leadId: lead.zohoLeadId,
        title: primary ? 'WhatsApp Proposal Shared' : 'WhatsApp Follow-up Initiated',
        content: primary
          ? `Shared proposal link (${origin}${primary.url}) with ${lead.fullName} via WhatsApp.`
          : `Initiated WhatsApp follow-up with ${lead.fullName} for ${lead.destination}.`,
      }),
    }).catch(() => {});
  };

  const handleCopyProposalLink = (url: string, slug: string) => {
    const fullUrl = `${window.location.origin}${url}`;
    navigator.clipboard.writeText(fullUrl);
    setCopiedSlug(slug);
    showToast('success', 'Proposal link copied to clipboard!');
    setTimeout(() => setCopiedSlug(null), 2000);
  };

  const openPayLinkModal = (lead: SalesLeadRow) => {
    const firstOpt = lead.itineraries[0];
    const quoted =
      (firstOpt?.finalQuotationAmount && Number(firstOpt.finalQuotationAmount) > 0
        ? Number(firstOpt.finalQuotationAmount)
        : lead.quotedAmount) || 0;
    const pending = lead.balancePending > 0 ? lead.balancePending : Math.max(0, quoted - (lead.advancePaid || 0));
    const defaultType: 'advance' | 'balance' | 'full' = lead.advancePaid > 0 ? 'balance' : 'advance';
    const defaultLinkAmt =
      defaultType === 'balance' && pending > 0
        ? pending
        : quoted > 0
        ? Math.round(quoted * 0.25)
        : '';

    setPayModalLead(lead);
    setPaySelectedOption(firstOpt?.optionNumber || 1);
    setPayTotalAmount(quoted > 0 ? String(quoted) : '');
    setPayLinkAmount(defaultLinkAmt ? String(defaultLinkAmt) : '');
    setPayType(defaultType);
    setPaySendEmail(Boolean(lead.email));
    setGeneratedPayResult(null);
  };

  const openConfirmBookingModal = async (lead: SalesLeadRow) => {
    setLoadingConfirmOptions(lead.zohoLeadId);
    try {
      const res = await fetch(
        `/api/sales/lead-itineraries?inquiryId=${encodeURIComponent(lead.inquiryId)}&zohoLeadId=${encodeURIComponent(lead.zohoLeadId)}`,
        {
          headers: { 'x-sales-token': getSalesToken() },
          cache: 'no-store',
        }
      );
      const data = await res.json();
      const fetchedOpts = res.ok && data.success && Array.isArray(data.options) ? data.options : [];
      const fallbackOpts =
        fetchedOpts.length > 0
          ? fetchedOpts
          : lead.itineraries.length > 0
          ? lead.itineraries.map(it => ({
              optionNumber: it.optionNumber,
              title: it.title,
              totalAmount: Number(it.finalQuotationAmount || lead.quotedAmount || 0),
              url: it.url,
              noOfDays: lead.noOfDays || 5,
              noOfNights: lead.noOfNights || 4,
              hotels: [],
              dayActivities: [],
              vehicleType: 'Dedicated Private Cab',
              b2bTransportCost: 0,
            }))
          : [
              {
                optionNumber: 1,
                title: `${lead.destination} Custom Package`,
                totalAmount: lead.quotedAmount || 0,
                url: '',
                noOfDays: lead.noOfDays || 5,
                noOfNights: lead.noOfNights || 4,
                hotels: [],
                dayActivities: [],
                vehicleType: 'Dedicated Private Cab',
                b2bTransportCost: 0,
              },
            ];

      setConfirmOptions(fallbackOpts);
      setConfirmLead(lead);
    } catch {
      showToast('error', 'Failed to load itinerary options for this lead.');
    } finally {
      setLoadingConfirmOptions(null);
    }
  };

  const handleGeneratePaymentLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!payModalLead) return;
    const amt = Number(payLinkAmount);
    if (!Number.isFinite(amt) || amt < 1) {
      showToast('error', 'Please enter a valid payment amount.');
      return;
    }

    setGeneratingPayLink(true);
    try {
      const res = await fetch('/api/sales/payment-link', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-sales-token': getSalesToken(),
        },
        body: JSON.stringify({
          leadId: payModalLead.zohoLeadId,
          inquiryId: payModalLead.inquiryId,
          fullName: payModalLead.fullName,
          email: payModalLead.email,
          phone: payModalLead.phone,
          destination: payModalLead.destination,
          totalAmount: Number(payTotalAmount || 0),
          linkAmount: amt,
          paymentType: payType,
          sendEmail: paySendEmail,
          optionNumber: paySelectedOption,
          itinerarySlug:
            payModalLead.itineraries.find(i => i.optionNumber === paySelectedOption)?.slug ||
            payModalLead.itineraries[0]?.slug ||
            '',
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to generate Razorpay link.');
      }

      setGeneratedPayResult({
        shortUrl: data.shortUrl,
        emailSent: Boolean(data.emailSent),
        emailError: data.emailError || null,
      });
      showToast(
        'success',
        data.emailSent
          ? `Razorpay link generated & emailed to ${payModalLead.email}!`
          : 'Razorpay payment link generated!'
      );
    } catch (err: any) {
      showToast('error', err?.message || 'Could not generate payment link.');
    } finally {
      setGeneratingPayLink(false);
    }
  };

  const uniqueStatuses = useMemo(() => {
    const set = new Set<string>(ZOHO_STATUS_OPTIONS);
    leads.forEach(l => {
      if (l.status) set.add(l.status);
    });
    return Array.from(set);
  }, [leads]);

  const filteredLeads = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return leads.filter(lead => {
      if (selectedOwner !== 'ALL' && lead.ownerName !== selectedOwner) return false;
      if (statusFilter !== 'ALL' && lead.status !== statusFilter) return false;
      if (quickFilter === 'needs_quote' && !lead.needsQuote) return false;
      if (quickFilter === 'stale' && !lead.isStale24h) return false;
      if (quickFilter === 'quoted' && !(lead.itineraries.length > 0 && !lead.isHandedOver)) return false;
      if (quickFilter === 'handed_over' && !lead.isHandedOver) return false;
      if (quickFilter === 'hot' && !lead.isHotLead) return false;
      if (quickFilter === 'urgent' && !lead.isUrgentDeparture) return false;

      if (dateRangeFilter === 'today' && lead.hoursSinceUpdate > 24) return false;
      if (dateRangeFilter === '7d' && lead.hoursSinceUpdate > 24 * 7) return false;
      if (dateRangeFilter === '30d' && lead.hoursSinceUpdate > 24 * 30) return false;
      if (
        dateRangeFilter === 'upcoming' &&
        (lead.daysUntilTravel === null || lead.daysUntilTravel < 0 || lead.daysUntilTravel > 45)
      ) {
        return false;
      }

      if (q) {
        const haystack = [
          lead.fullName,
          lead.inquiryId,
          lead.zohoLeadId,
          lead.phone,
          lead.email,
          lead.destination,
          lead.ownerName,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [leads, selectedOwner, statusFilter, quickFilter, dateRangeFilter, searchQuery]);

  const filteredProposals = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return recentItineraries;
    return recentItineraries.filter(item =>
      [item.title, item.travelerName, item.inquiryId, item.destination, item.slug]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [recentItineraries, searchQuery]);

  const handleExportCSV = () => {
    const headers = [
      'Inquiry ID',
      'Client Name',
      'Phone',
      'Owner',
      'Destination',
      'Travel Start Date',
      'Days',
      'Guests',
      'Zoho Status',
      'Quoted Amount',
      'Advance Paid',
      'Proposal Views',
      'Hours Since Update',
      'Handed Over To Ops',
    ];
    const escapeCsv = (val: any) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = filteredLeads.map(l =>
      [
        l.inquiryId,
        l.fullName,
        l.phone,
        l.ownerName,
        l.destination,
        l.travelStartDate,
        l.noOfDays,
        l.guests,
        l.status,
        l.quotedAmount || 0,
        l.advancePaid || 0,
        l.totalViews || 0,
        l.hoursSinceUpdate,
        l.isHandedOver ? 'Yes' : 'No',
      ]
        .map(escapeCsv)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wanderphilia-sales-pipeline-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('success', `Exported ${filteredLeads.length} leads to CSV.`);
  };

  return (
    <div className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-7 space-y-6">
      {/* Toast Notification */}
      {toastMsg && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-2xl border shadow-2xl flex items-center gap-2.5 text-xs font-bold animate-in fade-in slide-in-from-bottom-4 ${
            toastMsg.type === 'success'
              ? 'bg-emerald-950/95 border-emerald-600 text-emerald-200'
              : 'bg-red-950/95 border-red-600 text-red-200'
          }`}
        >
          {toastMsg.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          ) : (
            <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
          )}
          <span>{toastMsg.text}</span>
        </div>
      )}

      {/* HERO COMMAND BANNER */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-400 text-[11px] font-black uppercase tracking-wider">
                <UserCheck className="w-3.5 h-3.5" />
                Sales Accountability Command
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                  zohoConnected
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                    : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    zohoConnected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
                  }`}
                />
                {zohoConnected ? 'Zoho CRM Live Connected' : 'Zoho Sync Warning'}
              </span>
              {syncedAt && (
                <span className="text-[11px] text-slate-400">
                  Synced {new Date(syncedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Sales Pipeline, Hot Leads &amp; Zoho Accountability
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
              Track live client proposal views, spot unquoted or overdue leads, share pre-filled WhatsApp quotes, and launch the Itinerary Generator in 1 click.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setQuickPayName('');
                setQuickPayEmail('');
                setQuickPayPhone('');
                setQuickPayDesc('Custom Trip Payment');
                setQuickPayAmount('');
                setQuickPaySendEmail(true);
                setQuickPayResult(null);
                setQuickPayOpen(true);
              }}
              className="h-11 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-black text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-600/20 transition-all cursor-pointer"
            >
              <CreditCard className="w-4 h-4" />
              <span>+ Quick Pay Link</span>
            </button>

            <button
              type="button"
              onClick={handleExportCSV}
              disabled={filteredLeads.length === 0}
              className="h-11 px-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
            >
              <Download className="w-4 h-4 text-emerald-400" />
              <span>Export CSV</span>
            </button>

            <button
              type="button"
              onClick={() => fetchDashboardData(true)}
              disabled={refreshing}
              className="h-11 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold text-xs flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 text-orange-400 ${refreshing ? 'animate-spin' : ''}`} />
              <span>{refreshing ? 'Syncing Zoho...' : 'Sync Zoho Live'}</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenGenerator()}
              className="h-11 px-5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white font-black text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-orange-600/30 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Open Itinerary Generator</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Zoho Warning / Error Banner */}
      {(error || zohoError) && (
        <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-700/60 text-amber-200 text-xs flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{error || `Zoho CRM Notice: ${zohoError}`}</span>
          </div>
          <button
            type="button"
            onClick={() => fetchDashboardData(true)}
            className="px-3 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 font-bold cursor-pointer shrink-0"
          >
            Retry
          </button>
        </div>
      )}

      {/* ACCOUNTABILITY KPI CARDS (6 cards including Hot Leads & Urgent Departures) */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        <button
          type="button"
          onClick={() => {
            setActiveSubTab('pipeline');
            setQuickFilter('all');
          }}
          className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
            quickFilter === 'all' && activeSubTab === 'pipeline'
              ? 'bg-slate-900 border-orange-500/70 ring-1 ring-orange-500/40'
              : 'bg-slate-900/70 border-slate-800 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold mb-1.5">
            <span>Zoho Leads</span>
            <Users className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-2xl font-black text-white">
            {(zohoTotalCount ?? metrics.totalLeads).toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            Total in Zoho CRM
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveSubTab('pipeline');
            setQuickFilter('needs_quote');
          }}
          className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
            quickFilter === 'needs_quote'
              ? 'bg-amber-950/40 border-amber-500 ring-1 ring-amber-500/40'
              : 'bg-slate-900/70 border-slate-800 hover:border-amber-500/40'
          }`}
        >
          <div className="flex items-center justify-between text-xs text-amber-300 font-semibold mb-1.5">
            <span>Quote Pending</span>
            <FileText className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-amber-400">{metrics.needsQuoteCount}</div>
          <div className="text-[11px] text-slate-400 mt-1">No itinerary yet</div>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveSubTab('pipeline');
            setQuickFilter('hot');
          }}
          className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
            quickFilter === 'hot'
              ? 'bg-orange-950/50 border-orange-500 ring-1 ring-orange-500/40'
              : 'bg-slate-900/70 border-slate-800 hover:border-orange-500/40'
          }`}
        >
          <div className="flex items-center justify-between text-xs text-orange-300 font-semibold mb-1.5">
            <span>Hot Leads 🔥</span>
            <Flame className="w-4 h-4 text-orange-400" />
          </div>
          <div className="text-2xl font-black text-orange-400">{metrics.hotLeadsCount}</div>
          <div className="text-[11px] text-slate-400 mt-1">Client opened quote</div>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveSubTab('pipeline');
            setQuickFilter('stale');
          }}
          className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
            quickFilter === 'stale'
              ? 'bg-red-950/40 border-red-500 ring-1 ring-red-500/40'
              : 'bg-slate-900/70 border-slate-800 hover:border-red-500/40'
          }`}
        >
          <div className="flex items-center justify-between text-xs text-red-300 font-semibold mb-1.5">
            <span>Overdue (&gt;24h)</span>
            <Clock className="w-4 h-4 text-red-400" />
          </div>
          <div className="text-2xl font-black text-red-400">{metrics.stale24hCount}</div>
          <div className="text-[11px] text-slate-400 mt-1">
            {metrics.overdue48hCount > 0 ? `${metrics.overdue48hCount} critical (48h+)` : 'Follow-up needed'}
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveSubTab('pipeline');
            setQuickFilter('urgent');
          }}
          className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
            quickFilter === 'urgent'
              ? 'bg-purple-950/40 border-purple-500 ring-1 ring-purple-500/40'
              : 'bg-slate-900/70 border-slate-800 hover:border-purple-500/40'
          }`}
        >
          <div className="flex items-center justify-between text-xs text-purple-300 font-semibold mb-1.5">
            <span>Urgent (&lt;15d)</span>
            <Calendar className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-black text-purple-300">{metrics.urgentDepartureCount}</div>
          <div className="text-[11px] text-slate-400 mt-1">Near travel date</div>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveSubTab('pipeline');
            setQuickFilter('handed_over');
          }}
          className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
            quickFilter === 'handed_over'
              ? 'bg-emerald-950/40 border-emerald-500 ring-1 ring-emerald-500/40'
              : 'bg-slate-900/70 border-slate-800 hover:border-emerald-500/40'
          }`}
        >
          <div className="flex items-center justify-between text-xs text-emerald-300 font-semibold mb-1.5">
            <span>Booked / Ops</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-emerald-400">{metrics.handedOverCount}</div>
          <div className="text-[11px] text-slate-400 mt-1">
            Adv: {formatINR(metrics.totalAdvanceCollected)}
          </div>
        </button>
      </div>

      {/* REP ACCOUNTABILITY STRIP (ZOHO OWNERS) */}
      {owners.length > 0 && (
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-3.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-orange-400" />
              Sales Rep Accountability (Filter by Zoho Owner)
            </span>
            {selectedOwner !== 'ALL' && (
              <button
                type="button"
                onClick={() => setSelectedOwner('ALL')}
                className="text-[11px] text-orange-400 hover:underline font-semibold cursor-pointer"
              >
                Show All Reps
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedOwner('ALL')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                selectedOwner === 'ALL'
                  ? 'bg-orange-600 text-white border-orange-500 shadow-sm'
                  : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
              }`}
            >
              All Reps ({leads.length})
            </button>
            {owners.map(owner => (
              <button
                key={owner.ownerName}
                type="button"
                onClick={() => setSelectedOwner(owner.ownerName)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer flex items-center gap-2 ${
                  selectedOwner === owner.ownerName
                    ? 'bg-orange-600/20 text-orange-300 border-orange-500'
                    : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                <span>{owner.ownerName}</span>
                <span className="px-1.5 py-0.5 rounded-md bg-slate-800 text-[10px] text-slate-200 font-bold">
                  {owner.total}
                </span>
                {owner.needsQuote > 0 && (
                  <span className="px-1.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                    {owner.needsQuote} unquoted
                  </span>
                )}
                {owner.stale24h > 0 && (
                  <span className="px-1.5 py-0.5 rounded-md bg-red-500/20 text-red-300 text-[10px] font-bold">
                    {owner.stale24h} overdue
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* MAIN TOOLBAR & SUB-TABS */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="p-4 sm:p-5 border-b border-slate-800 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          {/* Sub-Tabs */}
          <div className="flex items-center gap-2 bg-slate-950 p-1 rounded-xl border border-slate-800 self-start">
            <button
              type="button"
              onClick={() => setActiveSubTab('pipeline')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeSubTab === 'pipeline'
                  ? 'bg-orange-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Zoho Lead Queue ({filteredLeads.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveSubTab('proposals')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeSubTab === 'proposals'
                  ? 'bg-orange-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Recent Proposals ({filteredProposals.length})</span>
            </button>
          </div>

          {/* Search, Date Filter & Status Filter */}
          <div className="flex flex-wrap items-center gap-2.5 flex-1 xl:justify-end">
            <div className="relative flex-1 min-w-[200px] max-w-xs">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search Name, Inquiry ID, Phone..."
                className="w-full h-10 pl-9 pr-3 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
              />
            </div>

            {activeSubTab === 'pipeline' && (
              <>
                <select
                  value={visibleLimit}
                  onChange={e => setVisibleLimit(Number(e.target.value))}
                  className="h-10 px-3 rounded-xl bg-slate-950 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-orange-500"
                  title="Rows per view"
                >
                  <option value={50}>Show 50</option>
                  <option value={100}>Show 100</option>
                  <option value={200}>Show 200</option>
                  <option value={filteredLeads.length || 9999}>Show All ({filteredLeads.length})</option>
                </select>

                <select
                  value={dateRangeFilter}
                  onChange={e => setDateRangeFilter(e.target.value as any)}
                  className="h-10 px-3 rounded-xl bg-slate-950 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-orange-500"
                >
                  <option value="all">All Dates</option>
                  <option value="today">Updated Today (&lt;24h)</option>
                  <option value="7d">Last 7 Days</option>
                  <option value="30d">Last 30 Days</option>
                  <option value="upcoming">Upcoming Travel (45d)</option>
                </select>

                <div className="flex items-center gap-1.5">
                  <Filter className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
                  <select
                    value={statusFilter}
                    onChange={e => setStatusFilter(e.target.value)}
                    className="h-10 px-3 rounded-xl bg-slate-950 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-orange-500"
                  >
                    <option value="ALL">All Zoho Statuses</option>
                    {uniqueStatuses.map(st => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}
          </div>
        </div>

        {/* CONTENT BODY */}
        {loading ? (
          <div className="p-14 text-center space-y-3">
            <RefreshCw className="w-8 h-8 text-orange-400 animate-spin mx-auto" />
            <p className="text-sm text-slate-300 font-semibold">Syncing live Zoho CRM leads &amp; proposals...</p>
          </div>
        ) : activeSubTab === 'pipeline' ? (
          filteredLeads.length === 0 ? (
            <div className="p-12 text-center space-y-3">
              <Users className="w-10 h-10 text-slate-600 mx-auto" />
              <p className="text-sm text-slate-300 font-bold">No leads match your current filters.</p>
              <button
                type="button"
                onClick={() => {
                  setQuickFilter('all');
                  setSelectedOwner('ALL');
                  setStatusFilter('ALL');
                  setDateRangeFilter('all');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-orange-400 font-bold cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-950/90 border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                      <th className="py-3.5 px-4">Client &amp; Inquiry</th>
                      <th className="py-3.5 px-3">Owner</th>
                      <th className="py-3.5 px-3">Trip &amp; Urgency</th>
                      <th className="py-3.5 px-3">Quote &amp; Views</th>
                      <th className="py-3.5 px-3">Follow-up SLA</th>
                      <th className="py-3.5 px-3">Zoho Status</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80 text-xs">
                    {filteredLeads.slice(0, visibleLimit).map(lead => {
                      const cleanPhone = lead.phone.replace(/[^\d]/g, '');
                      const waPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
                      const primaryItinerary = lead.itineraries[0];

                      return (
                        <tr key={lead.zohoLeadId} className="hover:bg-slate-800/40 transition-colors">
                          {/* Client & Inquiry */}
                          <td className="py-3.5 px-4 align-top">
                            <div className="font-bold text-white text-sm flex items-center gap-1.5">
                              <span>{lead.fullName}</span>
                              {lead.isHotLead && (
                                <span
                                  className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-orange-500/20 border border-orange-500/40 text-orange-300 text-[9px] font-black"
                                  title="Client opened proposal link"
                                >
                                  <Flame className="w-2.5 h-2.5" /> HOT
                                </span>
                              )}
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5 mt-1">
                              <span className="px-2 py-0.5 rounded-md bg-slate-800 text-orange-300 font-mono text-[10px] font-bold border border-slate-700">
                                {lead.inquiryId}
                              </span>
                              {lead.phone && <span className="text-[11px] text-slate-400">{lead.phone}</span>}
                            </div>
                            <div className="flex items-center gap-2 mt-2">
                              {lead.phone && (
                                <a
                                  href={`tel:${lead.phone}`}
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[10px] font-semibold"
                                  title="Call Client"
                                >
                                  <Phone className="w-3 h-3 text-sky-400" />
                                  Call
                                </a>
                              )}
                              {waPhone && (
                                <button
                                  type="button"
                                  onClick={() => handleWhatsAppShare(lead, waPhone)}
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-950/70 hover:bg-emerald-900/70 border border-emerald-700/50 text-emerald-300 text-[10px] font-semibold cursor-pointer"
                                  title="Send Pre-filled Proposal on WhatsApp & Log to Zoho"
                                >
                                  <Send className="w-3 h-3" />
                                  {primaryItinerary ? 'WhatsApp Quote' : 'WhatsApp'}
                                </button>
                              )}
                            </div>
                          </td>

                          {/* Owner */}
                          <td className="py-3.5 px-3 align-top">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 font-semibold text-[11px]">
                              <UserCheck className="w-3 h-3 text-orange-400" />
                              {lead.ownerName}
                            </span>
                            <div className="text-[10px] text-slate-500 mt-1">{lead.leadSource}</div>
                          </td>

                          {/* Trip & Urgency */}
                          <td className="py-3.5 px-3 align-top">
                            <div className="font-semibold text-slate-100 flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                              <span>{lead.destination}</span>
                            </div>
                            <div className="text-[11px] text-slate-400 mt-1 flex flex-wrap items-center gap-1.5">
                              {lead.travelStartDate && (
                                <span className="inline-flex items-center gap-1">
                                  <Calendar className="w-3 h-3" />
                                  {lead.travelStartDate}
                                </span>
                              )}
                              {(lead.noOfDays > 0 || lead.guests > 0) && (
                                <span>
                                  {lead.noOfDays > 0 ? `${lead.noOfDays}D` : ''}
                                  {lead.guests > 0 ? ` • ${lead.guests} Pax` : ''}
                                </span>
                              )}
                            </div>
                            {lead.isUrgentDeparture && lead.daysUntilTravel !== null && (
                              <div className="mt-1.5">
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-purple-500/20 border border-purple-500/40 text-purple-300 text-[10px] font-bold">
                                  Departs in {lead.daysUntilTravel}d
                                </span>
                              </div>
                            )}
                          </td>

                          {/* Quote & Views */}
                          <td className="py-3.5 px-3 align-top">
                            {lead.isHandedOver ? (
                              <div className="space-y-1">
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-[11px]">
                                  <Building2 className="w-3 h-3" />
                                  Handed Over to Ops
                                </span>
                                {lead.advancePaid > 0 && (
                                  <div className="text-[11px] text-emerald-400 font-bold">
                                    Adv: {formatINR(lead.advancePaid)}
                                  </div>
                                )}
                              </div>
                            ) : primaryItinerary ? (
                              <div className="space-y-1.5">
                                <div className="flex items-center gap-1.5">
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 font-bold text-[10px]">
                                    {lead.itineraries.length} Opt{lead.itineraries.length > 1 ? 's' : ''}
                                  </span>
                                  {lead.quotedAmount > 0 && (
                                    <span className="font-bold text-white text-[11px]">
                                      {formatINR(lead.quotedAmount)}
                                    </span>
                                  )}
                                </div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <a
                                    href={primaryItinerary.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-[11px] text-orange-400 hover:underline font-semibold"
                                  >
                                    View <ExternalLink className="w-3 h-3" />
                                  </a>
                                  {lead.totalViews > 0 ? (
                                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[10px] font-bold">
                                      <Eye className="w-3 h-3" />
                                      {lead.totalViews}x ({formatViewedAgo(lead.lastViewedAt)})
                                    </span>
                                  ) : (
                                    <span className="text-[10px] text-slate-500">Not opened yet</span>
                                  )}
                                </div>
                              </div>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold text-[11px]">
                                <AlertTriangle className="w-3 h-3" />
                                Quote Pending
                              </span>
                            )}
                          </td>

                          {/* Follow-up SLA */}
                          <td className="py-3.5 px-3 align-top">
                            {lead.isClosedOrBooked ? (
                              <span className="text-[11px] text-slate-400">Closed / Active Trip</span>
                            ) : lead.isOverdue48h ? (
                              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-red-500/15 border border-red-500/40 text-red-300 font-bold text-[11px]">
                                <Clock className="w-3 h-3" />
                                {formatRelativeHours(lead.hoursSinceUpdate)} (Critical)
                              </span>
                            ) : lead.isStale24h ? (
                              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold text-[11px]">
                                <Clock className="w-3 h-3" />
                                {formatRelativeHours(lead.hoursSinceUpdate)}
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-semibold text-[11px]">
                                <Check className="w-3 h-3" />
                                {formatRelativeHours(lead.hoursSinceUpdate)}
                              </span>
                            )}
                          </td>

                          {/* Zoho Status Inline Select */}
                          <td className="py-3.5 px-3 align-top">
                            <select
                              value={lead.status}
                              disabled={updatingStatusLeadId === lead.zohoLeadId}
                              onChange={e => handleUpdateZohoStatus(lead, e.target.value)}
                              className="h-8 px-2.5 rounded-lg bg-slate-950 border border-slate-700 text-[11px] font-semibold text-slate-200 focus:outline-none focus:border-orange-500 disabled:opacity-50"
                            >
                              {uniqueStatuses.map(st => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                          </td>

                          {/* Actions */}
                          <td className="py-3.5 px-4 align-top text-right">
                            <div className="flex items-center justify-end gap-1.5 flex-wrap">
                              {!lead.isHandedOver && (
                                lead.itineraries.length > 0 ? (
                                  <button
                                    type="button"
                                    disabled={loadingConfirmOptions === lead.zohoLeadId}
                                    onClick={() => openConfirmBookingModal(lead)}
                                    className="h-8 px-2.5 rounded-lg bg-sky-950/80 hover:bg-sky-900/80 border border-sky-600/50 text-sky-300 font-bold text-[11px] inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                                    title="Confirm Bank Transfer Payment, Convert Lead & Handover to Ops"
                                  >
                                    {loadingConfirmOptions === lead.zohoLeadId ? (
                                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                                    ) : (
                                      <ShieldCheck className="w-3.5 h-3.5" />
                                    )}
                                    <span>Confirm Payment</span>
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    disabled
                                    className="h-8 px-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-500 font-semibold text-[11px] inline-flex items-center gap-1 cursor-not-allowed opacity-75"
                                    title="Generate an itinerary first before confirming payment"
                                  >
                                    <span>No Itinerary</span>
                                  </button>
                                )
                              )}

                              {(lead.itineraries.length > 0 || lead.isHandedOver) && (
                                <button
                                  type="button"
                                  onClick={() => openPayLinkModal(lead)}
                                  className="h-8 px-2.5 rounded-lg bg-emerald-950/70 hover:bg-emerald-900/70 border border-emerald-700/50 text-emerald-300 font-bold text-[11px] inline-flex items-center gap-1 cursor-pointer"
                                  title="Generate Personal Razorpay Payment Link & Send Invoice"
                                >
                                  <CreditCard className="w-3.5 h-3.5" />
                                  <span>Pay Link</span>
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={() => {
                                  setNoteModalLead(lead);
                                  setNoteTitle('Sales Follow-up Log');
                                  setNoteContent('');
                                }}
                                className="h-8 px-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-semibold text-[11px] inline-flex items-center gap-1 cursor-pointer"
                                title="Log Follow-up Note to Zoho CRM"
                              >
                                <MessageSquarePlus className="w-3.5 h-3.5 text-sky-400" />
                                <span>Log Note</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => onOpenGenerator(lead.inquiryId)}
                                className={`h-8 px-3 rounded-lg font-bold text-[11px] inline-flex items-center gap-1 cursor-pointer transition-all ${
                                  lead.needsQuote
                                    ? 'bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white shadow-sm'
                                    : 'bg-slate-800 hover:bg-orange-600/20 border border-orange-500/40 text-orange-300'
                                }`}
                              >
                                <Sparkles className="w-3 h-3" />
                                <span>{lead.needsQuote ? 'Generate Quote' : 'Open Studio'}</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {filteredLeads.length > visibleLimit && (
                <div className="p-4 border-t border-slate-800 flex flex-wrap items-center justify-center gap-3 bg-slate-950/50">
                  <span className="text-xs text-slate-400">
                    Showing {Math.min(visibleLimit, filteredLeads.length)} of {filteredLeads.length} matching leads
                  </span>
                  <button
                    type="button"
                    onClick={() => setVisibleLimit(prev => prev + 50)}
                    className="h-9 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-orange-300 cursor-pointer"
                  >
                    Show +50 More
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisibleLimit(filteredLeads.length)}
                    className="h-9 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 cursor-pointer"
                  >
                    Show All ({filteredLeads.length})
                  </button>
                </div>
              )}
            </>
          )
        ) : (
          /* RECENT PROPOSALS SUB-TAB */
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-950/90 border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                  <th className="py-3.5 px-4">Proposal &amp; Client</th>
                  <th className="py-3.5 px-3">Inquiry ID</th>
                  <th className="py-3.5 px-3">Destination &amp; Duration</th>
                  <th className="py-3.5 px-3">Quote</th>
                  <th className="py-3.5 px-3">Client Views</th>
                  <th className="py-3.5 px-3">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 text-xs">
                {filteredProposals.map(item => (
                  <tr key={item.slug} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-white text-sm">{item.travelerName}</div>
                      <div className="text-[11px] text-slate-400 line-clamp-1">{item.title}</div>
                    </td>
                    <td className="py-3.5 px-3">
                      <span className="px-2 py-0.5 rounded-md bg-slate-800 text-orange-300 font-mono text-[10px] font-bold border border-slate-700">
                        {item.inquiryId || item.slug}
                      </span>
                      <span className="ml-1.5 text-[10px] text-slate-400">Opt {item.optionNumber}</span>
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="font-semibold text-slate-200">{item.destination}</div>
                      <div className="text-[11px] text-slate-400">
                        {item.nights}N / {item.days}D
                      </div>
                    </td>
                    <td className="py-3.5 px-3 font-bold text-white">
                      {formatINR(item.finalQuotationAmount)}
                    </td>
                    <td className="py-3.5 px-3">
                      {item.viewCount && item.viewCount > 0 ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-bold text-[10px]">
                          <Eye className="w-3 h-3" />
                          {item.viewCount} views ({formatViewedAgo(item.lastViewedAt)})
                        </span>
                      ) : (
                        <span className="text-[11px] text-slate-500">Not opened yet</span>
                      )}
                    </td>
                    <td className="py-3.5 px-3">
                      {item.isHandedOver ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-[10px]">
                          <CheckCircle2 className="w-3 h-3" />
                          Handed Over
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 font-semibold text-[10px]">
                          {item.paymentStage}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopyProposalLink(item.url, item.slug)}
                          className="h-8 px-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          {copiedSlug === item.slug ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5 text-slate-400" />
                          )}
                          <span>Copy</span>
                        </button>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="h-8 px-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-orange-300 text-[11px] font-semibold inline-flex items-center gap-1"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Open</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => onOpenGenerator(item.inquiryId || item.slug)}
                          className="h-8 px-3 rounded-lg bg-orange-600/20 hover:bg-orange-600/30 border border-orange-500/40 text-orange-300 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Sparkles className="w-3 h-3" />
                          <span>Edit</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* LOG FOLLOW-UP NOTE MODAL */}
      {noteModalLead && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-black text-white flex items-center gap-2">
                  <MessageSquarePlus className="w-4 h-4 text-orange-400" />
                  Log Follow-up Note to Zoho CRM
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Lead: <strong className="text-slate-200">{noteModalLead.fullName}</strong> ({noteModalLead.inquiryId})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setNoteModalLead(null)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Quick Templates
              </span>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_NOTE_TEMPLATES.map((tpl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setNoteContent(tpl)}
                    className="text-left px-2.5 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-[11px] text-slate-300 cursor-pointer transition-colors"
                  >
                    {tpl}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmitZohoNote} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Note Title</label>
                <input
                  type="text"
                  value={noteTitle}
                  onChange={e => setNoteTitle(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-orange-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Follow-up Summary</label>
                <textarea
                  rows={4}
                  required
                  value={noteContent}
                  onChange={e => setNoteContent(e.target.value)}
                  placeholder="Write call / WhatsApp follow-up details..."
                  className="w-full p-3 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setNoteModalLead(null)}
                  className="h-10 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingNote || !noteContent.trim()}
                  className="h-10 px-5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white text-xs font-black flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {submittingNote ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Saving to Zoho...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Save Note to Zoho CRM</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* GENERATE RAZORPAY PAYMENT LINK MODAL */}
      {payModalLead && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-black text-white flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-emerald-400" />
                  Generate Razorpay Payment Link
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Client: <strong className="text-slate-200">{payModalLead.fullName}</strong> ({payModalLead.inquiryId})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPayModalLead(null)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {generatedPayResult ? (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 space-y-2">
                  <div className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    Personal Payment Link Ready ({formatINR(Number(payLinkAmount))})
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-orange-300 break-all">
                    {generatedPayResult.shortUrl}
                  </div>
                  {generatedPayResult.emailSent && (
                    <p className="text-[11px] text-emerald-300/90">
                      Proforma Invoice + Payment Link sent to <strong>{payModalLead.email}</strong>.
                    </p>
                  )}
                  {generatedPayResult.emailError && (
                    <p className="text-[11px] text-amber-300">
                      Link created, but email failed: {generatedPayResult.emailError}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(generatedPayResult.shortUrl);
                      showToast('success', 'Payment link copied!');
                    }}
                    className="h-10 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Copy Link
                  </button>
                  {payModalLead.phone && (
                    <button
                      type="button"
                      onClick={() => {
                        const cleanPhone = payModalLead.phone.replace(/[^\d]/g, '');
                        const waPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
                        const msg = `Hi ${payModalLead.fullName},\n\nHere is your personalized *Wanderphilia* payment link for *${payModalLead.destination}* (${payModalLead.inquiryId}):\n\n*Amount Due:* ${formatINR(Number(payLinkAmount))}\n*Pay Securely:* ${generatedPayResult.shortUrl}\n\nOnce paid, your booking will be confirmed automatically!`;
                        window.open(`https://wa.me/${waPhone}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
                      }}
                      className="h-10 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Send on WhatsApp
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setPayModalLead(null)}
                    className="h-10 px-4 rounded-xl bg-slate-950 border border-slate-700 text-xs font-semibold text-slate-300 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleGeneratePaymentLink} className="space-y-4">
                {payModalLead.itineraries.length > 0 && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Select Itinerary Option
                    </label>
                    <select
                      value={paySelectedOption}
                      onChange={e => {
                        const optNum = Number(e.target.value);
                        setPaySelectedOption(optNum);
                        const chosen = payModalLead.itineraries.find(i => i.optionNumber === optNum);
                        if (chosen?.finalQuotationAmount && Number(chosen.finalQuotationAmount) > 0) {
                          const total = Number(chosen.finalQuotationAmount);
                          setPayTotalAmount(String(total));
                          if (payType === 'advance') {
                            setPayLinkAmount(String(Math.round(total * 0.25)));
                          } else if (payType === 'full') {
                            setPayLinkAmount(String(total));
                          }
                        }
                      }}
                      className="w-full h-10 px-3 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-orange-500"
                    >
                      {payModalLead.itineraries.map(it => (
                        <option key={it.slug} value={it.optionNumber}>
                          Option {it.optionNumber}: {it.title} ({it.finalQuotationAmount ? formatINR(it.finalQuotationAmount) : 'Quote TBD'})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Total Trip Cost (INR)
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={payTotalAmount}
                      onChange={e => setPayTotalAmount(e.target.value)}
                      placeholder="e.g. 150000"
                      className="w-full h-10 px-3 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Link Amount Now (INR)*
                    </label>
                    <input
                      type="number"
                      min={1}
                      required
                      value={payLinkAmount}
                      onChange={e => setPayLinkAmount(e.target.value)}
                      placeholder="e.g. 40000"
                      className="w-full h-10 px-3 rounded-xl bg-slate-950 border border-emerald-500/60 text-xs text-white font-bold focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                </div>

                {Number(payTotalAmount) > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: '25% Advance', pct: 0.25, type: 'advance' as const },
                      { label: '50% Advance', pct: 0.5, type: 'advance' as const },
                      { label: '100% Full', pct: 1, type: 'full' as const },
                    ].map(preset => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setPayLinkAmount(String(Math.round(Number(payTotalAmount) * preset.pct)));
                          setPayType(preset.type);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-[11px] font-semibold text-slate-300 cursor-pointer"
                      >
                        {preset.label} ({formatINR(Math.round(Number(payTotalAmount) * preset.pct))})
                      </button>
                    ))}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Payment Type</label>
                  <select
                    value={payType}
                    onChange={e => setPayType(e.target.value as 'advance' | 'balance' | 'full')}
                    className="w-full h-10 px-3 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-orange-500"
                  >
                    <option value="advance">Booking Advance</option>
                    <option value="balance">Balance Payment</option>
                    <option value="full">Full Package Payment</option>
                  </select>
                </div>

                <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={paySendEmail}
                    disabled={!payModalLead.email}
                    onChange={e => setPaySendEmail(e.target.checked)}
                    className="rounded border-slate-600"
                  />
                  <span>
                    Email Proforma Invoice + Payment Link to{' '}
                    <strong className="text-white">{payModalLead.email || 'No email on lead'}</strong>
                  </span>
                </label>

                <div className="flex items-center justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setPayModalLead(null)}
                    className="h-10 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={generatingPayLink || !payLinkAmount}
                    className="h-10 px-5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white text-xs font-black flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {generatingPayLink ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Creating Link...</span>
                      </>
                    ) : (
                      <>
                        <CreditCard className="w-3.5 h-3.5" />
                        <span>Generate Payment Link</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* CONFIRM PAYMENT (BANK TRANSFER -> CONVERT LEAD & HANDOVER TO OPS) MODAL */}
      {confirmLead && (
        <ConfirmBookingModal
          isOpen={Boolean(confirmLead)}
          onClose={() => setConfirmLead(null)}
          inquiryId={confirmLead.inquiryId}
          zohoLeadId={confirmLead.zohoLeadId}
          customerName={confirmLead.fullName}
          customerMobile={confirmLead.phone}
          customerEmail={confirmLead.email}
          destination={confirmOptions[0]?.destination || confirmLead.destination}
          travelStartDate={confirmOptions[0]?.travelStartDate || confirmLead.travelStartDate}
          travelEndDate={confirmOptions[0]?.travelEndDate || confirmLead.travelEndDate}
          duration={
            confirmOptions[0]?.duration ||
            `${confirmLead.noOfNights || 4} Nights / ${confirmLead.noOfDays || 5} Days`
          }
          noOfDays={confirmOptions[0]?.noOfDays || confirmLead.noOfDays || 5}
          noOfNights={confirmOptions[0]?.noOfNights || confirmLead.noOfNights || 4}
          adults={confirmOptions[0]?.adults || confirmLead.guests || 2}
          kids={confirmOptions[0]?.kids || 0}
          childrenDetails={confirmOptions[0]?.childrenDetails || []}
          roomsCount={confirmOptions[0]?.roomsCount || 1}
          sharingType={confirmOptions[0]?.sharingType || 'Double Sharing'}
          itineraryUrl={confirmOptions[0]?.url || confirmLead.itineraries[0]?.url || ''}
          dayActivities={confirmOptions[0]?.dayActivities || []}
          availableOptions={confirmOptions}
          initialSelectedOption={confirmOptions[0]?.optionNumber || 1}
          onBookingConfirmed={() => {
            showToast(
              'success',
              `${confirmLead.fullName} confirmed! Lead converted in Zoho CRM & handed over to Operations.`
            );
            setConfirmLead(null);
            fetchDashboardData(true);
          }}
        />
      )}

      {/* QUICK / MANUAL RANDOM PAYMENT LINK MODAL */}
      {quickPayOpen && (
        <div
          onClick={() => setQuickPayOpen(false)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={e => e.stopPropagation()}
            className="bg-slate-900 border border-slate-700 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-black text-white flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-emerald-400" />
                  Quick / Random Payment Link
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Generate a custom Razorpay link for anyone without a Zoho Lead
                </p>
              </div>
              <button
                type="button"
                onClick={() => setQuickPayOpen(false)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {quickPayResult ? (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 space-y-2">
                  <div className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    Link Ready ({formatINR(Number(quickPayAmount))})
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-orange-300 break-all">
                    {quickPayResult.shortUrl}
                  </div>
                  {quickPayResult.emailSent && (
                    <p className="text-[11px] text-emerald-300">
                      Invoice &amp; Link emailed to <strong>{quickPayEmail}</strong>.
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(quickPayResult.shortUrl);
                      showToast('success', 'Payment link copied!');
                    }}
                    className="h-10 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Copy Link
                  </button>
                  {quickPayPhone && (
                    <button
                      type="button"
                      onClick={() => {
                        const clean = quickPayPhone.replace(/[^\d]/g, '');
                        const wa = clean.length === 10 ? `91${clean}` : clean;
                        const msg = `Hi ${quickPayName},\n\nHere is your *Wanderphilia* payment link for *${quickPayDesc}*:\n\n*Amount:* ${formatINR(Number(quickPayAmount))}\n*Pay Securely:* ${quickPayResult.shortUrl}`;
                        window.open(`https://wa.me/${wa}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
                      }}
                      className="h-10 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      WhatsApp
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setQuickPayOpen(false)}
                    className="h-10 px-4 rounded-xl bg-slate-950 border border-slate-700 text-xs font-semibold text-slate-300 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleGenerateQuickPayLink} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Client Name*</label>
                  <input
                    type="text"
                    required
                    value={quickPayName}
                    onChange={e => setQuickPayName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full h-10 px-3 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Amount (INR)*</label>
                    <input
                      type="number"
                      min={1}
                      required
                      value={quickPayAmount}
                      onChange={e => setQuickPayAmount(e.target.value)}
                      placeholder="e.g. 15000"
                      className="w-full h-10 px-3 rounded-xl bg-slate-950 border border-emerald-500/60 text-xs text-white font-bold focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Phone (Optional)</label>
                    <input
                      type="text"
                      value={quickPayPhone}
                      onChange={e => setQuickPayPhone(e.target.value)}
                      placeholder="9876543210"
                      className="w-full h-10 px-3 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Email (Optional — sends Invoice PDF)</label>
                  <input
                    type="email"
                    value={quickPayEmail}
                    onChange={e => setQuickPayEmail(e.target.value)}
                    placeholder="client@email.com"
                    className="w-full h-10 px-3 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Purpose / Trip Name</label>
                  <input
                    type="text"
                    value={quickPayDesc}
                    onChange={e => setQuickPayDesc(e.target.value)}
                    placeholder="e.g. Rajasthan Trip Advance"
                    className="w-full h-10 px-3 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                {quickPayEmail.trim() && (
                  <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={quickPaySendEmail}
                      onChange={e => setQuickPaySendEmail(e.target.checked)}
                      className="rounded border-slate-600"
                    />
                    <span>Send Invoice PDF + Link via Email</span>
                  </label>
                )}
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setQuickPayOpen(false)}
                    className="h-10 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={quickPayLoading}
                    className="h-10 px-5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white text-xs font-black flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {quickPayLoading ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Generating...</span>
                      </>
                    ) : (
                      <>
                        <CreditCard className="w-3.5 h-3.5" />
                        <span>Generate Link</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
