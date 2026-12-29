import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type {
  AdminAccount,
  AppNotification,
  BookingWorkflowStatus,
  DemoPaymentStatus,
  ManagedBooking,
  PanditRecord,
  PlatformSettings,
  UserAccount,
} from '../auth/authTypes';
import type { Puja, PujaCategory } from '../types';
import type {
  ChatbotSettingsConfig,
  CustomerQueryRecord,
  CustomerQueryStatus,
} from '../types/chat';
import { PUJA_CATEGORIES } from '../data/categories';
import {
  SEED_ADMINS,
  SEED_BOOKINGS,
  SEED_NOTIFICATIONS,
  SEED_PANDITS,
  SEED_PUJAS,
  SEED_SETTINGS,
  SEED_USERS,
} from '../data/seedStore';
import {
  getDefaultModeConfig,
  getModePackagePrice,
  isSafeMeetingLink,
  validateBookingModeSelection,
} from '../utils/pujaMode';
import {
  canConfirmBookingWithoutPaid,
  canManualMarkPaidByAdmin,
  CONFIRMED_OR_LATER_STATUSES,
  evaluateFrontendPaymentRule,
  isCashMethod,
} from '../utils/paymentRules';

const STORE_KEYS = {
  users: 'ujjain_puja_users_v1',
  admins: 'ujjain_puja_admins_v1',
  bookings: 'ujjain_puja_managed_bookings_v1',
  pandits: 'ujjain_puja_pandits_v1',
  pujas: 'ujjain_puja_catalog_v1',
  categories: 'ujjain_puja_categories_v1',
  notifications: 'ujjain_puja_notifications_v1',
  settings: 'ujjain_puja_settings_v1',
  customerQueries: 'ujjain_puja_customer_queries_v1',
  chatbotSettings: 'ujjain_puja_chatbot_settings_v1',
} as const;

const DEFAULT_CHATBOT_SETTINGS: ChatbotSettingsConfig = {
  enabled: true,
  assistantName: 'Poojan Assistant',
  welcomeMessage:
    'Namaste! Ask me anything in Hindi, English, or Hinglish about our Ujjain pujas, categories, pricing, online/offline booking, or Vedic pandits.',
  fallbackMessage:
    "I'm sorry, I couldn't find the exact information you're looking for. You can contact our team directly or submit your query below. Our team will assist you.",
  contactNumber: SEED_SETTINGS.supportPhone,
  whatsappNumber: '917340000000',
  supportEmail: SEED_SETTINGS.supportEmail,
  suggestedQuestions: [
    'कौन-कौन सी पूजा उपलब्ध हैं?',
    'What is the price of Mangal Dosh Puja?',
    'How can I book a puja?',
    'Which languages do your Pandits speak?',
  ],
  businessInfo:
    'Ujjain Puja connects devotees across India and abroad with experienced Vedic pandits in Ujjain, Madhya Pradesh for both Online (live video sankalp) and Offline (in-person temple pavilion or Shipra ghat) rituals.',
  allowGeneralKnowledge: false,
  minRelevanceScore: 0.42,
  syncMeta: {
    lastFullSyncAt: null,
    lastSyncStatus: 'IDLE',
    lastSyncSummary: '',
  },
};

const SEED_CATEGORIES: PujaCategory[] = PUJA_CATEGORIES.map((c) => ({
  ...c,
  id: c.id ?? `cat-${c.slug}`,
}));

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as T;
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export interface AdminBookingUpdatePayload {
  status?: BookingWorkflowStatus;
  assignedPanditId?: string;
  confirmedDate?: string;
  confirmedTime?: string;
  paymentStatus?: DemoPaymentStatus;
  customerRemarks?: string;
  internalNotes?: string;
  actorName: string;
  timelineRemark?: string;
}

export interface AdminOnlineDetailsPayload {
  meetingLink?: string;
  streamingPlatform?: string;
  instructions?: string;
  onlineStatus: 'NOT_STARTED' | 'LINK_SHARED' | 'LIVE' | 'COMPLETED';
  actorName: string;
}

export interface AdminOfflineDetailsPayload {
  locationDetails: string;
  attendanceStatus: 'EXPECTED' | 'CHECKED_IN' | 'ABSENT' | 'COMPLETED';
  physicalInstructions?: string;
  devoteeCount?: number;
  actorName: string;
}

interface DataStoreContextValue {
  users: UserAccount[];
  admins: AdminAccount[];
  bookings: ManagedBooking[];
  pandits: PanditRecord[];
  pujas: Puja[];
  categories: PujaCategory[];
  notifications: AppNotification[];
  settings: PlatformSettings;
  customerQueries: CustomerQueryRecord[];
  chatbotSettings: ChatbotSettingsConfig;

  // User operations
  addUser: (user: UserAccount) => void;
  updateUser: (
    userId: string,
    patch: Partial<
      Pick<
        UserAccount,
        | 'firstName'
        | 'lastName'
        | 'username'
        | 'email'
        | 'mobile'
        | 'address'
        | 'avatarUrl'
        | 'status'
        | 'isEmailVerified'
        | 'emailOtpHash'
        | 'emailOtpSalt'
        | 'emailOtpExpiresAt'
        | 'emailOtpAttempts'
        | 'emailOtpLastSentAt'
        | 'deletedAt'
        | 'passwordHash'
        | 'salt'
      >
    >
  ) => void;
  deleteUser: (userId: string) => void;

  // Booking operations
  createBooking: (booking: ManagedBooking) => { ok: boolean; error?: string; booking?: ManagedBooking };
  upsertBookingFromServer: (booking: ManagedBooking) => void;
  updateBookingByAdmin: (bookingId: string, payload: AdminBookingUpdatePayload) => { ok: boolean; error?: string };
  markCashReceivedForBooking: (bookingId: string, actorName: string, note?: string) => { ok: boolean; error?: string };
  updateBookingOnlineDetails: (bookingId: string, payload: AdminOnlineDetailsPayload) => { ok: boolean; error?: string };
  updateBookingOfflineDetails: (bookingId: string, payload: AdminOfflineDetailsPayload) => { ok: boolean; error?: string };
  requestCancelBookingByUser: (bookingId: string, userId: string, reason: string) => boolean;

  // Pandit operations
  addPandit: (pandit: PanditRecord) => void;
  updatePandit: (panditId: string, patch: Partial<PanditRecord>) => void;
  deletePandit: (panditId: string) => void;

  // Puja operations
  addPuja: (puja: Puja) => void;
  updatePuja: (pujaId: string, patch: Partial<Puja>) => void;
  deletePuja: (pujaId: string) => void;

  // Category operations
  addCategory: (category: PujaCategory) => { ok: boolean; error?: string };
  updateCategory: (categoryId: string, patch: Partial<PujaCategory>) => { ok: boolean; error?: string };
  deleteCategory: (categoryId: string, reassignToCategoryId?: string) => { ok: boolean; error?: string; associatedCount?: number };

  // Notification operations
  pushNotification: (notif: Omit<AppNotification, 'id' | 'createdAt' | 'read'>) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: (role: 'USER' | 'ADMIN', recipientId: string) => void;

  // Settings
  updateSettings: (patch: Partial<PlatformSettings>) => void;

  // Chatbot & customer queries
  addCustomerQuery: (payload: {
    fullName: string;
    email: string;
    mobile: string;
    query: string;
    additionalDetails?: string;
    sessionId?: string;
    source?: 'CHATBOT_FALLBACK' | 'CONTACT_FORM';
  }) => CustomerQueryRecord;
  updateCustomerQuery: (
    id: string,
    patch: { status?: CustomerQueryStatus; internalRemarks?: string }
  ) => void;
  deleteCustomerQuery: (id: string) => void;
  updateChatbotSettings: (patch: Partial<ChatbotSettingsConfig>) => void;

  resetDemoStore: () => void;
}

const DataStoreContext = createContext<DataStoreContextValue | null>(null);

export function DataStoreProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<UserAccount[]>(() => readStorage(STORE_KEYS.users, SEED_USERS));
  const [admins] = useState<AdminAccount[]>(() => readStorage(STORE_KEYS.admins, SEED_ADMINS));
  const [bookings, setBookings] = useState<ManagedBooking[]>(() =>
    readStorage(STORE_KEYS.bookings, SEED_BOOKINGS)
  );
  const [pandits, setPandits] = useState<PanditRecord[]>(() =>
    readStorage(STORE_KEYS.pandits, SEED_PANDITS)
  );
  const [categories, setCategories] = useState<PujaCategory[]>(() => {
    const stored = readStorage(STORE_KEYS.categories, SEED_CATEGORIES);
    return stored.map((c) => ({ ...c, id: c.id ?? `cat-${c.slug}` }));
  });
  const [pujas, setPujas] = useState<Puja[]>(() => {
    const stored = readStorage(STORE_KEYS.pujas, SEED_PUJAS);
    return stored.map((p) => ({
      ...p,
      categoryId: p.categoryId ?? `cat-${p.category}`,
      modeConfig: p.modeConfig ?? getDefaultModeConfig(p),
    }));
  });
  const [notifications, setNotifications] = useState<AppNotification[]>(() =>
    readStorage(STORE_KEYS.notifications, SEED_NOTIFICATIONS)
  );
  const [settings, setSettings] = useState<PlatformSettings>(() =>
    readStorage(STORE_KEYS.settings, SEED_SETTINGS)
  );
  const [customerQueries, setCustomerQueries] = useState<CustomerQueryRecord[]>(() =>
    readStorage(STORE_KEYS.customerQueries, [])
  );
  const [chatbotSettings, setChatbotSettings] = useState<ChatbotSettingsConfig>(() => ({
    ...DEFAULT_CHATBOT_SETTINGS,
    ...readStorage<Partial<ChatbotSettingsConfig>>(STORE_KEYS.chatbotSettings, {}),
  }));

  useEffect(() => writeStorage(STORE_KEYS.users, users), [users]);
  useEffect(() => writeStorage(STORE_KEYS.bookings, bookings), [bookings]);
  useEffect(() => writeStorage(STORE_KEYS.pandits, pandits), [pandits]);
  useEffect(() => writeStorage(STORE_KEYS.categories, categories), [categories]);
  useEffect(() => writeStorage(STORE_KEYS.pujas, pujas), [pujas]);
  useEffect(() => writeStorage(STORE_KEYS.notifications, notifications), [notifications]);
  useEffect(() => writeStorage(STORE_KEYS.settings, settings), [settings]);
  useEffect(() => writeStorage(STORE_KEYS.customerQueries, customerQueries), [customerQueries]);
  useEffect(() => writeStorage(STORE_KEYS.chatbotSettings, chatbotSettings), [chatbotSettings]);

  const pushNotification = useCallback(
    (notif: Omit<AppNotification, 'id' | 'createdAt' | 'read'>) => {
      const entry: AppNotification = {
        ...notif,
        id: `NTF-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: new Date().toISOString(),
        read: false,
      };
      setNotifications((prev) => [entry, ...prev]);
    },
    []
  );

  const addUser = useCallback((user: UserAccount) => {
    setUsers((prev) => [user, ...prev]);
  }, []);

  const updateUser = useCallback(
    (
      userId: string,
      patch: Partial<
        Pick<
          UserAccount,
          | 'firstName'
          | 'lastName'
          | 'username'
          | 'email'
          | 'mobile'
          | 'address'
          | 'avatarUrl'
          | 'status'
          | 'isEmailVerified'
          | 'emailOtpHash'
          | 'emailOtpSalt'
          | 'emailOtpExpiresAt'
          | 'emailOtpAttempts'
          | 'emailOtpLastSentAt'
          | 'deletedAt'
          | 'passwordHash'
          | 'salt'
        >
      >
    ) => {
      // Strictly never allows updating role through this mutation
      setUsers((prev) =>
        prev.map((u) =>
          u.id === userId ? { ...u, ...patch, role: 'USER', updatedAt: new Date().toISOString() } : u
        )
      );
    },
    []
  );

  const deleteUser = useCallback((userId: string) => {
    // Delete user account while preserving historical booking audit records intact
    setUsers((prev) => prev.filter((u) => u.id !== userId));
  }, []);

  const createBooking = useCallback(
    (booking: ManagedBooking): { ok: boolean; error?: string; booking?: ManagedBooking } => {
      const puja = pujas.find((p) => p.id === booking.pujaId || p.slug === booking.pujaSlug);
      if (!puja) {
        return { ok: false, error: 'Selected puja no longer exists.' };
      }

      const modeCheck = validateBookingModeSelection({
        puja,
        mode: booking.pujaMode,
        date: booking.preferredDate,
        timeSlot: booking.preferredTime,
        attendeeCount: booking.devoteeDetails.devoteeCount,
        bookings,
      });
      if (!modeCheck.ok) {
        return { ok: false, error: modeCheck.error };
      }

      // Duplicate submission guard (same user, puja, mode, date, and slot)
      const duplicate = bookings.some(
        (b) =>
          b.userId === booking.userId &&
          b.pujaId === puja.id &&
          b.pujaMode === booking.pujaMode &&
          b.preferredDate === booking.preferredDate &&
          b.preferredTime === booking.preferredTime &&
          !['CANCELLED', 'REJECTED'].includes(b.status)
      );
      if (duplicate) {
        return {
          ok: false,
          error: 'You already have an active booking for this puja, mode, date, and time slot.',
        };
      }

      // Enforce Online/Offline payment rules
      const choice = isCashMethod(booking.paymentMethod) ? 'CASH' : 'CASHFREE';
      const rule = evaluateFrontendPaymentRule(booking.pujaMode, choice);
      if (!rule.ok) {
        return { ok: false, error: rule.error };
      }

      // Authoritative pricing recalculation — never trust caller totals
      const pkg = puja.packages.find((k) => k.id === booking.packageId) ?? puja.packages[0];
      const mode = booking.pujaMode!;
      const cfg = puja.modeConfig ?? getDefaultModeConfig(puja);
      const baseAmount = getModePackagePrice(puja, pkg, mode);
      const extraGuests = mode === 'OFFLINE' ? Math.max(0, booking.devoteeDetails.devoteeCount - 4) : 0;
      const arrangementFee =
        (mode === 'ONLINE' ? Math.min(151, settings.arrangementFeeInr) : settings.arrangementFeeInr) +
        extraGuests * 200;
      const taxAmount = Math.round((baseAmount + arrangementFee) * (settings.taxRatePercent / 100));
      const amount = baseAmount + arrangementFee + taxAmount;

      const authoritative: ManagedBooking = {
        ...booking,
        pujaId: puja.id,
        pujaSlug: puja.slug,
        pujaName: puja.name,
        pujaMode: mode,
        pujaModeLabel: mode === 'ONLINE' ? 'Online Puja' : 'Offline Puja',
        status: rule.initialStatus,
        paymentMethod: choice,
        paymentStatus: rule.initialPaymentStatus,
        latestOrderId: choice === 'CASH' ? `CASH_${booking.bookingId}` : booking.latestOrderId,
        latestPaymentRef: choice === 'CASH' ? `CASH-${booking.bookingId}` : booking.latestPaymentRef,
        baseAmount,
        arrangementFee,
        taxAmount,
        amount,
        onlineDetails:
          mode === 'ONLINE'
            ? {
                streamingPlatform: booking.onlineDetails?.streamingPlatform || 'Google Meet',
                instructions: cfg.onlineInstructions,
                onlineStatus: 'NOT_STARTED',
              }
            : undefined,
        offlineDetails:
          mode === 'OFFLINE'
            ? {
                locationDetails: cfg.offlineLocation,
                attendanceStatus: 'EXPECTED',
                physicalInstructions: booking.offlineDetails?.physicalInstructions || '',
              }
            : undefined,
      };

      setBookings((prev) => [authoritative, ...prev]);
      pushNotification({
        recipientRole: 'ADMIN',
        recipientId: 'ALL_ADMINS',
        title: `New ${mode} Booking: ${authoritative.bookingId}`,
        message: `${authoritative.userName} submitted ${authoritative.pujaName} (${authoritative.pujaModeLabel}) for ${authoritative.preferredDate} [${choice}].`,
        bookingId: authoritative.bookingId,
      });
      pushNotification({
        recipientRole: 'USER',
        recipientId: authoritative.userId,
        title: choice === 'CASHFREE'
          ? `Payment Pending (${authoritative.bookingId})`
          : `Booking Submitted (${authoritative.bookingId})`,
        message: choice === 'CASHFREE'
          ? `Complete Cashfree payment to confirm your ${authoritative.pujaModeLabel} for ${authoritative.pujaName}.`
          : `Your Offline Puja (${authoritative.pujaName}) is pending review. ₹${authoritative.amount} is due in cash.`,
        bookingId: authoritative.bookingId,
      });
      return { ok: true, booking: authoritative };
    },
    [bookings, pujas, settings, pushNotification]
  );

  const upsertBookingFromServer = useCallback((serverBooking: ManagedBooking) => {
    setBookings((prev) => {
      const idx = prev.findIndex((b) => b.bookingId === serverBooking.bookingId);
      if (idx === -1) return [serverBooking, ...prev];
      const next = [...prev];
      next[idx] = { ...next[idx], ...serverBooking };
      return next;
    });
  }, []);

  const updateBookingByAdmin = useCallback(
    (bookingId: string, payload: AdminBookingUpdatePayload): { ok: boolean; error?: string } => {
      const target = bookings.find((b) => b.bookingId === bookingId);
      if (!target) return { ok: false, error: 'Booking not found.' };

      const nextStatus = payload.status ?? target.status;
      if (
        payload.status &&
        CONFIRMED_OR_LATER_STATUSES.includes(nextStatus) &&
        !canConfirmBookingWithoutPaid({ pujaMode: target.pujaMode, paymentStatus: payload.paymentStatus ?? target.paymentStatus })
      ) {
        return {
          ok: false,
          error: 'Online Puja bookings cannot be confirmed until Cashfree payment is verified as PAID.',
        };
      }

      if (
        payload.paymentStatus &&
        (payload.paymentStatus === 'PAID' || payload.paymentStatus === 'DEMO_PAID') &&
        target.paymentStatus !== 'PAID' &&
        target.paymentStatus !== 'DEMO_PAID'
      ) {
        const manualCheck = canManualMarkPaidByAdmin(target);
        if (!manualCheck.ok) {
          return { ok: false, error: manualCheck.error };
        }
      }

      const now = new Date().toISOString();
      let updatedUserId: string | null = null;
      let pujaLabel = '';

      setBookings((prev) =>
        prev.map((b) => {
          if (b.bookingId !== bookingId) return b;
          updatedUserId = b.userId;
          pujaLabel = b.pujaName;
          const nextTimeline = [
            ...b.timeline,
            {
              id: `tl-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
              status: nextStatus,
              timestamp: now,
              actor: payload.actorName,
              remark:
                payload.timelineRemark?.trim() ||
                payload.customerRemarks?.trim() ||
                `Booking updated to ${nextStatus.replace('_', ' ')}.`,
            },
          ];
          return {
            ...b,
            status: nextStatus,
            assignedPanditId:
              payload.assignedPanditId !== undefined ? payload.assignedPanditId : b.assignedPanditId,
            confirmedDate: payload.confirmedDate !== undefined ? payload.confirmedDate : b.confirmedDate,
            confirmedTime: payload.confirmedTime !== undefined ? payload.confirmedTime : b.confirmedTime,
            paymentStatus: payload.paymentStatus ?? b.paymentStatus,
            customerRemarks:
              payload.customerRemarks !== undefined ? payload.customerRemarks : b.customerRemarks,
            internalNotes:
              payload.internalNotes !== undefined ? payload.internalNotes : b.internalNotes,
            timeline: nextTimeline,
            updatedAt: now,
          };
        })
      );

      if (updatedUserId) {
        const panditObj = payload.assignedPanditId
          ? pandits.find((p) => p.id === payload.assignedPanditId)
          : undefined;
        pushNotification({
          recipientRole: 'USER',
          recipientId: updatedUserId,
          title: `Update on ${bookingId}`,
          message: `Your ${pujaLabel} booking is now ${nextStatus.replace('_', ' ')}${
            panditObj ? ` · Assigned Pandit: ${panditObj.name}` : ''
          }${payload.confirmedDate ? ` · Scheduled: ${payload.confirmedDate} ${payload.confirmedTime ?? ''}` : ''}.`,
          bookingId,
        });
      }
      return { ok: true };
    },
    [bookings, pandits, pushNotification]
  );

  const markCashReceivedForBooking = useCallback(
    (bookingId: string, actorName: string, note = ''): { ok: boolean; error?: string } => {
      const target = bookings.find((b) => b.bookingId === bookingId);
      if (!target) return { ok: false, error: 'Booking not found.' };
      const check = canManualMarkPaidByAdmin(target);
      if (!check.ok) return { ok: false, error: check.error };

      const now = new Date().toISOString();
      const trimmedNote = note.trim();
      setBookings((prev) =>
        prev.map((b) =>
          b.bookingId === bookingId
            ? {
                ...b,
                paymentStatus: 'PAID',
                paymentVerifiedAt: now,
                cashReceivedByName: actorName,
                cashReceivedAt: now,
                latestPaymentRef: b.latestPaymentRef || `CASH-${b.bookingId}`,
                timeline: [
                  ...b.timeline,
                  {
                    id: `tl-${Date.now()}`,
                    status: b.status,
                    timestamp: now,
                    actor: actorName,
                    remark: `Cash payment of ₹${b.amount} marked as received by ${actorName}.${trimmedNote ? ` Note: ${trimmedNote}` : ''}`,
                  },
                ],
                updatedAt: now,
              }
            : b
        )
      );
      pushNotification({
        recipientRole: 'USER',
        recipientId: target.userId,
        title: `Cash Payment Received (${bookingId})`,
        message: `₹${target.amount} cash received for ${target.pujaName}. Thank you!`,
        bookingId,
      });
      return { ok: true };
    },
    [bookings, pushNotification]
  );

  const updateBookingOnlineDetails = useCallback(
    (bookingId: string, payload: AdminOnlineDetailsPayload): { ok: boolean; error?: string } => {
      const target = bookings.find((b) => b.bookingId === bookingId);
      if (!target || target.pujaMode !== 'ONLINE') {
        return { ok: false, error: 'Online details can only be updated on ONLINE bookings.' };
      }
      if (!isSafeMeetingLink(payload.meetingLink)) {
        return { ok: false, error: 'Meeting link must be a valid https:// URL.' };
      }
      const now = new Date().toISOString();
      const cleanedLink = payload.meetingLink?.trim() || undefined;
      const isAuthorized = ['CONFIRMED', 'PANDIT_ASSIGNED', 'SCHEDULED', 'IN_PROGRESS', 'COMPLETED'].includes(
        target.status
      );

      setBookings((prev) =>
        prev.map((b) =>
          b.bookingId === bookingId
            ? {
                ...b,
                onlineDetails: {
                  meetingLink: cleanedLink,
                  streamingPlatform: payload.streamingPlatform?.trim() || 'Google Meet',
                  instructions: payload.instructions?.trim() || '',
                  onlineStatus: payload.onlineStatus,
                },
                timeline: [
                  ...b.timeline,
                  {
                    id: `tl-${Date.now()}`,
                    status: b.status,
                    timestamp: now,
                    actor: payload.actorName,
                    remark: cleanedLink
                      ? `Online session updated (${payload.onlineStatus.replace('_', ' ')}).`
                      : `Online instructions updated (${payload.onlineStatus.replace('_', ' ')}).`,
                  },
                ],
                updatedAt: now,
              }
            : b
        )
      );

      // Only notify devotee about meeting link availability once booking is authorized/confirmed
      if (isAuthorized && cleanedLink) {
        pushNotification({
          recipientRole: 'USER',
          recipientId: target.userId,
          title: `Online Meeting Link Available (${bookingId})`,
          message: `Your streaming link for ${target.pujaName} is ready in My Bookings.`,
          bookingId,
        });
      } else {
        pushNotification({
          recipientRole: 'USER',
          recipientId: target.userId,
          title: `Online Puja Details Updated (${bookingId})`,
          message: `Streaming instructions updated for your ${target.pujaName} booking.`,
          bookingId,
        });
      }
      return { ok: true };
    },
    [bookings, pushNotification]
  );

  const updateBookingOfflineDetails = useCallback(
    (bookingId: string, payload: AdminOfflineDetailsPayload): { ok: boolean; error?: string } => {
      const target = bookings.find((b) => b.bookingId === bookingId);
      if (!target || target.pujaMode !== 'OFFLINE') {
        return { ok: false, error: 'Offline details can only be updated on OFFLINE bookings.' };
      }
      const now = new Date().toISOString();
      setBookings((prev) =>
        prev.map((b) =>
          b.bookingId === bookingId
            ? {
                ...b,
                devoteeDetails:
                  typeof payload.devoteeCount === 'number' && payload.devoteeCount >= 1
                    ? { ...b.devoteeDetails, devoteeCount: payload.devoteeCount }
                    : b.devoteeDetails,
                offlineDetails: {
                  locationDetails: payload.locationDetails.trim(),
                  attendanceStatus: payload.attendanceStatus,
                  physicalInstructions: payload.physicalInstructions?.trim() || '',
                },
                timeline: [
                  ...b.timeline,
                  {
                    id: `tl-${Date.now()}`,
                    status: b.status,
                    timestamp: now,
                    actor: payload.actorName,
                    remark: `Offline venue/attendance updated (${payload.attendanceStatus.replace('_', ' ')}).`,
                  },
                ],
                updatedAt: now,
              }
            : b
        )
      );
      pushNotification({
        recipientRole: 'USER',
        recipientId: target.userId,
        title: `Offline Venue Updated (${bookingId})`,
        message: `Temple location updated to ${payload.locationDetails.trim()} for ${target.pujaName}.`,
        bookingId,
      });
      return { ok: true };
    },
    [bookings, pushNotification]
  );

  const requestCancelBookingByUser = useCallback(
    (bookingId: string, userId: string, reason: string): boolean => {
      const target = bookings.find((b) => b.bookingId === bookingId && b.userId === userId);
      if (!target) return false;
      const now = new Date().toISOString();
      setBookings((prev) =>
        prev.map((b) => {
          if (b.bookingId !== bookingId || b.userId !== userId) return b;
          return {
            ...b,
            status: 'CANCELLED',
            paymentStatus: b.paymentStatus === 'DEMO_PAID' ? 'DEMO_REFUNDED' : b.paymentStatus,
            customerRemarks: reason.trim() || 'Cancelled by devotee.',
            timeline: [
              ...b.timeline,
              {
                id: `tl-${Date.now()}`,
                status: 'CANCELLED',
                timestamp: now,
                actor: target.userName,
                remark: reason.trim() || 'Cancellation requested by customer.',
              },
            ],
            updatedAt: now,
          };
        })
      );
      pushNotification({
        recipientRole: 'ADMIN',
        recipientId: 'ALL_ADMINS',
        title: `Booking Cancelled: ${bookingId}`,
        message: `${target.userName} cancelled ${target.pujaName}. Reason: ${reason || 'Not specified'}.`,
        bookingId,
      });
      return true;
    },
    [bookings, pushNotification]
  );

  const addPandit = useCallback((pandit: PanditRecord) => {
    setPandits((prev) => [pandit, ...prev]);
  }, []);

  const updatePandit = useCallback((panditId: string, patch: Partial<PanditRecord>) => {
    setPandits((prev) => prev.map((p) => (p.id === panditId ? { ...p, ...patch } : p)));
  }, []);

  const deletePandit = useCallback((panditId: string) => {
    setPandits((prev) => prev.filter((p) => p.id !== panditId));
    // Detach pandit from open/active bookings so there are no broken references
    setBookings((prev) =>
      prev.map((b) =>
        b.assignedPanditId === panditId && !['COMPLETED', 'CANCELLED', 'REJECTED'].includes(b.status)
          ? { ...b, assignedPanditId: undefined }
          : b
      )
    );
  }, []);

  const addPuja = useCallback((puja: Puja) => {
    setPujas((prev) => [puja, ...prev]);
  }, []);

  const updatePuja = useCallback((pujaId: string, patch: Partial<Puja>) => {
    setPujas((prev) => prev.map((p) => (p.id === pujaId ? { ...p, ...patch } : p)));
  }, []);

  const deletePuja = useCallback((pujaId: string) => {
    setPujas((prev) => prev.filter((p) => p.id !== pujaId));
  }, []);

  const addCategory = useCallback(
    (category: PujaCategory): { ok: boolean; error?: string } => {
      const cleanName = category.name.trim().toLowerCase();
      const cleanSlug = category.slug.trim().toLowerCase();
      if (categories.some((c) => c.name.trim().toLowerCase() === cleanName)) {
        return { ok: false, error: 'A category with this name already exists.' };
      }
      if (categories.some((c) => c.slug.trim().toLowerCase() === cleanSlug)) {
        return { ok: false, error: 'A category with this slug already exists.' };
      }
      const next: PujaCategory = {
        ...category,
        id: category.id ?? `cat-${cleanSlug}-${Date.now().toString(36).slice(-3)}`,
        slug: cleanSlug,
      };
      setCategories((prev) => [...prev, next]);
      return { ok: true };
    },
    [categories]
  );

  const updateCategory = useCallback(
    (categoryId: string, patch: Partial<PujaCategory>): { ok: boolean; error?: string } => {
      const existing = categories.find((c) => (c.id ?? `cat-${c.slug}`) === categoryId);
      if (!existing) return { ok: false, error: 'Category not found.' };
      if (patch.name) {
        const cleanName = patch.name.trim().toLowerCase();
        if (categories.some((c) => (c.id ?? `cat-${c.slug}`) !== categoryId && c.name.trim().toLowerCase() === cleanName)) {
          return { ok: false, error: 'Another category already uses this name.' };
        }
      }
      if (patch.slug) {
        const cleanSlug = patch.slug.trim().toLowerCase();
        if (categories.some((c) => (c.id ?? `cat-${c.slug}`) !== categoryId && c.slug.trim().toLowerCase() === cleanSlug)) {
          return { ok: false, error: 'Another category already uses this slug.' };
        }
      }
      const oldSlug = existing.slug;
      const newSlug = patch.slug ? patch.slug.trim().toLowerCase() : existing.slug;
      setCategories((prev) =>
        prev.map((c) =>
          (c.id ?? `cat-${c.slug}`) === categoryId
            ? { ...c, ...patch, slug: newSlug }
            : c
        )
      );
      if (newSlug !== oldSlug) {
        setPujas((prev) =>
          prev.map((p) =>
            p.categoryId === categoryId || p.category === oldSlug
              ? { ...p, category: newSlug, categoryId }
              : p
          )
        );
      }
      return { ok: true };
    },
    [categories]
  );

  const deleteCategory = useCallback(
    (categoryId: string, reassignToCategoryId?: string): { ok: boolean; error?: string; associatedCount?: number } => {
      const target = categories.find((c) => (c.id ?? `cat-${c.slug}`) === categoryId);
      if (!target) return { ok: false, error: 'Category not found.' };
      const associated = pujas.filter((p) => p.categoryId === categoryId || p.category === target.slug);
      if (associated.length > 0) {
        if (!reassignToCategoryId || reassignToCategoryId === categoryId) {
          return {
            ok: false,
            associatedCount: associated.length,
            error: `Cannot delete "${target.name}" while ${associated.length} puja(s) belong to it. Reassign them first.`,
          };
        }
        const replacement = categories.find((c) => (c.id ?? `cat-${c.slug}`) === reassignToCategoryId);
        if (!replacement) {
          return { ok: false, error: 'Selected replacement category does not exist.' };
        }
        const replacementId = replacement.id ?? `cat-${replacement.slug}`;
        setPujas((prev) =>
          prev.map((p) =>
            p.categoryId === categoryId || p.category === target.slug
              ? { ...p, category: replacement.slug, categoryId: replacementId }
              : p
          )
        );
      }
      setCategories((prev) => prev.filter((c) => (c.id ?? `cat-${c.slug}`) !== categoryId));
      return { ok: true };
    },
    [categories, pujas]
  );

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const markAllNotificationsRead = useCallback((role: 'USER' | 'ADMIN', recipientId: string) => {
    setNotifications((prev) =>
      prev.map((n) =>
        n.recipientRole === role && (role === 'ADMIN' || n.recipientId === recipientId)
          ? { ...n, read: true }
          : n
      )
    );
  }, []);

  const updateSettings = useCallback((patch: Partial<PlatformSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const addCustomerQuery = useCallback(
    (payload: {
      fullName: string;
      email: string;
      mobile: string;
      query: string;
      additionalDetails?: string;
      sessionId?: string;
      source?: 'CHATBOT_FALLBACK' | 'CONTACT_FORM';
    }): CustomerQueryRecord => {
      const nowIso = new Date().toISOString();
      const datePart = nowIso.slice(0, 10).replace(/-/g, '');
      const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
      const referenceId = `QRY-${datePart}-${suffix}`;
      const record: CustomerQueryRecord = {
        id: `qry-${Date.now().toString(36)}-${suffix.toLowerCase()}`,
        referenceId,
        fullName: payload.fullName.trim(),
        email: payload.email.trim().toLowerCase(),
        mobile: payload.mobile.trim(),
        query: payload.query.trim(),
        additionalDetails: payload.additionalDetails?.trim() || '',
        status: 'PENDING',
        internalRemarks: '',
        sessionId: payload.sessionId || '',
        source: payload.source ?? 'CHATBOT_FALLBACK',
        createdAt: nowIso,
        updatedAt: nowIso,
      };
      setCustomerQueries((prev) => [record, ...prev]);
      pushNotification({
        recipientRole: 'ADMIN',
        recipientId: 'ALL_ADMINS',
        title: `New Chatbot Query: ${referenceId}`,
        message: `${record.fullName} asked: "${record.query.slice(0, 110)}"`,
      });
      return record;
    },
    [pushNotification]
  );

  const updateCustomerQuery = useCallback(
    (id: string, patch: { status?: CustomerQueryStatus; internalRemarks?: string }) => {
      setCustomerQueries((prev) =>
        prev.map((q) =>
          q.id === id ? { ...q, ...patch, updatedAt: new Date().toISOString() } : q
        )
      );
    },
    []
  );

  const deleteCustomerQuery = useCallback((id: string) => {
    setCustomerQueries((prev) => prev.filter((q) => q.id !== id));
  }, []);

  const updateChatbotSettings = useCallback((patch: Partial<ChatbotSettingsConfig>) => {
    setChatbotSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetDemoStore = useCallback(() => {
    setUsers(SEED_USERS);
    setBookings(SEED_BOOKINGS);
    setPandits(SEED_PANDITS);
    setCategories(SEED_CATEGORIES);
    setPujas(SEED_PUJAS);
    setNotifications(SEED_NOTIFICATIONS);
    setSettings(SEED_SETTINGS);
    setCustomerQueries([]);
    setChatbotSettings(DEFAULT_CHATBOT_SETTINGS);
  }, []);

  return (
    <DataStoreContext.Provider
      value={{
        users,
        admins,
        bookings,
        pandits,
        pujas,
        categories,
        notifications,
        settings,
        customerQueries,
        chatbotSettings,
        addUser,
        updateUser,
        deleteUser,
        createBooking,
        upsertBookingFromServer,
        updateBookingByAdmin,
        markCashReceivedForBooking,
        updateBookingOnlineDetails,
        updateBookingOfflineDetails,
        requestCancelBookingByUser,
        addPandit,
        updatePandit,
        deletePandit,
        addPuja,
        updatePuja,
        deletePuja,
        addCategory,
        updateCategory,
        deleteCategory,
        pushNotification,
        markNotificationRead,
        markAllNotificationsRead,
        updateSettings,
        addCustomerQuery,
        updateCustomerQuery,
        deleteCustomerQuery,
        updateChatbotSettings,
        resetDemoStore,
      }}
    >
      {children}
    </DataStoreContext.Provider>
  );
}

export function useDataStore(): DataStoreContextValue {
  const ctx = useContext(DataStoreContext);
  if (!ctx) {
    throw new Error('useDataStore must be used inside DataStoreProvider');
  }
  return ctx;
}
