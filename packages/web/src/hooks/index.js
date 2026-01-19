/**
 * Hooks Index
 * Export all custom hooks for easy imports
 */

// Auth
export { useAuth, useSignIn, useSignUp, useSignOut } from './useAuth';

// Profile
export {
    useProfile,
    useUpdateProfile,
    useAllergies,
    useAddAllergy,
    useRemoveAllergy,
    profileKeys,
    // Admin hooks
    useUsers,
    useUser,
    userKeys
} from './useProfile';

// Doctors
export { useDoctors, useDoctor, useAddDoctorReview, doctorKeys } from './useDoctors';

// Hospitals
export { useHospitals, useHospital, hospitalKeys } from './useHospitals';

// Appointments
export {
    useAppointments,
    useAppointment,
    useCreateAppointment,
    useUpdateAppointmentStatus,
    useCancelAppointment,
    appointmentKeys
} from './useAppointments';

// Consultations
export {
    useUserConsultations,
    useConsultation,
    useConsultationMessages,
    useStartConsultation,
    useSendMessage,
    useEndConsultation,
    consultationKeys
} from './useConsultations';

// Lab
export {
    useLabTests,
    useLabCategories,
    useLabTest,
    useLabBookings,
    useCreateLabBooking,
    labKeys
} from './useLab';

// Pharmacy
export {
    useProducts,
    usePharmacyCategories,
    useProduct,
    usePharmacies,
    usePharmacyOrders,
    useCreatePharmacyOrder,
    pharmacyKeys
} from './usePharmacy';

// Orders
export {
    useOrders,
    useOrder,
    useCreateOrder,
    orderKeys
} from './useOrders';

// Wallet
export {
    useWalletBalance,
    useTransactions,
    usePaymentMethods,
    useTopUp,
    useAddPaymentMethod,
    useRemovePaymentMethod,
    walletKeys
} from './useWallet';

// Notifications
export {
    useNotifications,
    useUnreadCount,
    useMarkAsRead,
    useMarkAllAsRead,
    notificationKeys
} from './useNotifications';

// Medicine Reminders
export {
    useReminders,
    useMarkMedicineTaken,
    useMarkMedicineUntaken,
    reminderKeys
} from './useReminders';

// Control Schedules
export {
    useControlSchedules,
    useControlSchedule,
    useCreateControlSchedule,
    controlScheduleKeys
} from './useControlSchedules';

// Articles
export { useArticles, useArticleCategories, useArticle, articleKeys } from './useArticles';
