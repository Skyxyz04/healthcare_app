
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Icon from '../components/ui/Icon';
import {
    useNotifications,
    useMarkAllAsRead,
    useReminders,
    useMarkMedicineTaken,
    useControlSchedules,
    useAppointments
} from '../hooks';

const Notifications = () => {
    const [activeFilter, setActiveFilter] = useState('all');

    const filters = [
        { id: 'all', label: 'Semua' },
        { id: 'order', label: 'Pesanan' },
        { id: 'appointment', label: 'Janji Temu' },
        { id: 'promo', label: 'Promo' },
        { id: 'reminder', label: 'Pengingat' },
    ];

    // Fetch real data from API
    const { data: apiReminders = [] } = useReminders();
    const { data: controlSchedules = [] } = useControlSchedules();
    const { data: appointments = [] } = useAppointments();
    const markMedicineTaken = useMarkMedicineTaken();

    // Get medicine reminders from localStorage as fallback
    const [localReminders, setLocalReminders] = React.useState([]);

    React.useEffect(() => {
        const stored = localStorage.getItem('medicineReminders');
        if (stored) {
            try {
                setLocalReminders(JSON.parse(stored));
            } catch (e) {
                console.error('Failed to parse medicine reminders', e);
            }
        }
    }, []);

    // Transform API reminders to component format, or use localStorage
    const medicineRemindersRaw = apiReminders.length > 0 ? apiReminders : localReminders;
    const medicineReminders = medicineRemindersRaw.map(reminder => ({
        id: reminder.id,
        name: reminder.medicineName || reminder.name,
        dose: reminder.dosage || reminder.dose,
        nextTime: reminder.scheduledTime || reminder.times?.[0] || reminder.nextTime || '08:00',
        doctorName: reminder.doctorName,
        taken: reminder.taken || false
    }));

    // Get upcoming control schedule from API (first upcoming one)
    const upcomingSchedule = controlSchedules.find(s => new Date(s.scheduledDate) >= new Date());
    const hasControlSchedule = !!upcomingSchedule;
    const userSchedule = upcomingSchedule ? {
        hasControlSchedule: true,
        controlDate: new Date(upcomingSchedule.scheduledDate).toLocaleDateString('id-ID', {
            day: 'numeric', month: 'long', year: 'numeric'
        }),
        controlDoctor: upcomingSchedule.doctor?.name || upcomingSchedule.doctorName || 'Dokter',
        controlDoctorId: upcomingSchedule.doctorId,
        controlSpecialty: upcomingSchedule.doctor?.specialty || upcomingSchedule.specialty || ''
    } : null;

    // Mark medicine as taken - uses API mutation and localStorage
    const handleMarkTaken = (medicineId) => {
        // Try API mutation
        markMedicineTaken.mutate(medicineId);

        // Also update localStorage
        const stored = localStorage.getItem('medicineReminders');
        if (stored) {
            try {
                const reminders = JSON.parse(stored);
                const updated = reminders.map(r =>
                    r.id === medicineId ? { ...r, taken: true } : r
                );
                localStorage.setItem('medicineReminders', JSON.stringify(updated));
                setLocalReminders(updated);
            } catch (e) {
                console.error('Failed to update medicine reminders', e);
            }
        }
    };

    // Static promo notifications (these are generic and okay to show)
    const promoNotifications = [
        {
            id: 'promo-1',
            type: 'promo',
            status: 'info',
            icon: 'local_offer',
            iconBg: 'bg-blue-100 dark:bg-blue-900/30',
            iconColor: 'text-blue-600 dark:text-blue-400',
            title: 'Promo Spesial! 🎉',
            message: 'Diskon 20% untuk konsultasi pertama dengan dokter spesialis. Berlaku hingga akhir bulan.',
            time: '5 jam lalu',
            isRead: false,
            link: '/search',
            actionText: 'Lihat Promo'
        },
        {
            id: 'promo-2',
            type: 'promo',
            status: 'info',
            icon: 'science',
            iconBg: 'bg-rose-100 dark:bg-rose-900/30',
            iconColor: 'text-rose-600 dark:text-rose-400',
            title: 'Cek Lab dari Rumah',
            message: 'Layanan lab dari rumah kini tersedia! Nikmati kemudahan cek kesehatan tanpa antre.',
            time: '3 hari lalu',
            isRead: true,
            link: '/lab',
            actionText: 'Pesan Sekarang'
        },
    ];

    // Generate notifications from real appointments
    const appointmentNotifications = appointments.map(apt => {
        const doctorName = apt.doctor?.name || apt.doctorName || 'Dokter';
        const scheduledDate = apt.scheduledAt ? new Date(apt.scheduledAt).toLocaleDateString('id-ID', {
            day: 'numeric', month: 'long', year: 'numeric'
        }) : '';

        if (apt.status === 'scheduled' || apt.status === 'confirmed') {
            return {
                id: `apt-${apt.id}`,
                type: 'appointment',
                status: 'upcoming',
                icon: 'event_available',
                iconBg: 'bg-purple-100 dark:bg-purple-900/30',
                iconColor: 'text-purple-600 dark:text-purple-400',
                title: '📅 Jadwal Konsultasi',
                message: `Konsultasi dengan ${doctorName} pada ${scheduledDate}.`,
                time: 'Mendatang',
                isRead: false,
                link: `/doctor/${apt.doctorId}`,
                actionText: 'Lihat Detail'
            };
        } else if (apt.status === 'completed') {
            return {
                id: `apt-${apt.id}`,
                type: 'appointment',
                status: 'completed',
                icon: 'task_alt',
                iconBg: 'bg-emerald-100 dark:bg-emerald-900/30',
                iconColor: 'text-emerald-600 dark:text-emerald-400',
                title: 'Konsultasi Selesai ✓',
                message: `Konsultasi dengan ${doctorName} telah selesai. Lihat ringkasan medis.`,
                time: scheduledDate,
                isRead: true,
                link: `/summary/${apt.consultationId || apt.id}`,
                actionText: 'Lihat Ringkasan'
            };
        }
        return null;
    }).filter(Boolean);

    // Add control schedule notification only if user has one (from real API data)
    const scheduleNotification = hasControlSchedule && userSchedule
        ? [{
            id: 'control-schedule',
            type: 'appointment',
            status: 'upcoming',
            icon: 'event_available',
            iconBg: 'bg-purple-100 dark:bg-purple-900/30',
            iconColor: 'text-purple-600 dark:text-purple-400',
            title: '📅 Jadwal Kontrol',
            message: `Jadwal kontrol dengan ${userSchedule.controlDoctor} (${userSchedule.controlSpecialty}) pada ${userSchedule.controlDate}.`,
            time: 'Dalam 3 hari',
            isRead: false,
            link: `/doctor/${userSchedule.controlDoctorId}`,
            actionText: 'Lihat Dokter'
        }]
        : [];

    // Combine all notifications
    const allLocalNotifications = [
        ...appointmentNotifications,
        ...scheduleNotification,
        ...promoNotifications
    ];

    // Fetch notifications from API with fallback to local notifications
    const { data: apiNotifications } = useNotifications();
    const markAllAsRead = useMarkAllAsRead();

    const notifications = apiNotifications?.length > 0 ? apiNotifications : allLocalNotifications;

    const filteredNotifications = activeFilter === 'all'
        ? notifications
        : notifications.filter(n => n.type === activeFilter);

    // Count pending medicine reminders
    const pendingMedicines = medicineReminders.filter(m => !m.taken);

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans text-[#0d141b] dark:text-white transition-colors">
            <Header />

            <main className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
                {/* Breadcrumb */}
                <div className="mb-8 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <Link to="/" className="hover:text-primary">Beranda</Link>
                    <Icon name="chevron_right" size={16} />
                    <span className="text-primary font-medium">Notifikasi</span>
                </div>

                <div className="max-w-3xl mx-auto">
                    <div className="flex items-center justify-between mb-6">
                        <h1 className="text-2xl font-bold text-[#0d141b] dark:text-white">Notifikasi</h1>
                        <button
                            onClick={() => markAllAsRead.mutate && markAllAsRead.mutate()}
                            className="text-primary font-bold text-sm hover:underline"
                        >
                            Tandai Semua Dibaca
                        </button>
                    </div>

                    {/* Medicine Reminders Card */}
                    {pendingMedicines.length > 0 && (
                        <div className="mb-6 rounded-xl border-2 border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20 p-4">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="size-10 rounded-full bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center">
                                    <Icon name="alarm" size={20} className="text-amber-600" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-[#0d141b] dark:text-white">⏰ Pengingat Obat Hari Ini</h3>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">
                                        {pendingMedicines.length} obat belum diminum
                                    </p>
                                </div>
                            </div>
                            <div className="space-y-2">
                                {pendingMedicines.map(med => (
                                    <div key={med.id} className="flex items-center justify-between bg-white dark:bg-[#1a2634] rounded-lg p-3">
                                        <div className="flex items-center gap-3">
                                            <Icon name="medication" size={20} className="text-amber-600" />
                                            <div>
                                                <p className="font-medium text-sm text-[#0d141b] dark:text-white">{med.name}</p>
                                                <p className="text-xs text-slate-500">{med.dose} • Waktu: {med.nextTime}</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleMarkTaken(med.id)}
                                            className="text-xs font-bold text-white bg-primary px-4 py-2 rounded-full hover:bg-primary-dark transition-colors"
                                        >
                                            ✓ Sudah Diminum
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Completed Medicine Reminders */}
                    {medicineReminders.filter(m => m.taken).length > 0 && (
                        <div className="mb-6 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-900/20 p-4">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="size-10 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center">
                                    <Icon name="check_circle" size={20} className="text-emerald-600" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-[#0d141b] dark:text-white">✓ Obat Sudah Diminum</h3>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">Hari ini</p>
                                </div>
                            </div>
                            <div className="space-y-2">
                                {medicineReminders.filter(m => m.taken).map(med => (
                                    <div key={med.id} className="flex items-center justify-between bg-white dark:bg-[#1a2634] rounded-lg p-3 opacity-75">
                                        <div className="flex items-center gap-3">
                                            <Icon name="check" size={20} className="text-emerald-600" />
                                            <div>
                                                <p className="font-medium text-sm text-[#0d141b] dark:text-white line-through">{med.name}</p>
                                                <p className="text-xs text-slate-500">{med.dose} • {med.nextTime}</p>
                                            </div>
                                        </div>
                                        <span className="text-xs font-medium text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30 px-3 py-1 rounded-full">
                                            Selesai
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Control Schedule Card */}
                    {hasControlSchedule && userSchedule && (
                        <div className="mb-6 rounded-xl border-2 border-purple-200 dark:border-purple-800 bg-purple-50 dark:bg-purple-900/20 p-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="size-10 rounded-full bg-purple-100 dark:bg-purple-900/40 flex items-center justify-center">
                                        <Icon name="event" size={20} className="text-purple-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-[#0d141b] dark:text-white">📅 Jadwal Kontrol Mendatang</h3>
                                        <p className="text-sm text-slate-600 dark:text-slate-300">
                                            {userSchedule.controlDoctor} • {userSchedule.controlSpecialty}
                                        </p>
                                        <p className="text-xs text-slate-500">{userSchedule.controlDate}</p>
                                    </div>
                                </div>
                                <Link
                                    to={`/doctor/${userSchedule.controlDoctorId}`}
                                    className="text-sm font-bold text-primary bg-primary/10 px-4 py-2 rounded-full hover:bg-primary/20"
                                >
                                    Lihat Dokter
                                </Link>
                            </div>
                        </div>
                    )}

                    {/* Filter Chips */}
                    <div className="mb-6 flex overflow-x-auto pb-2 scrollbar-hide gap-3">
                        {filters.map((filter) => (
                            <button
                                key={filter.id}
                                onClick={() => setActiveFilter(filter.id)}
                                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all ${activeFilter === filter.id
                                    ? "bg-primary text-white shadow-md shadow-blue-500/25"
                                    : "bg-white dark:bg-[#1a2634] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-primary/50"
                                    }`}
                            >
                                {filter.label}
                            </button>
                        ))}
                    </div>

                    {/* Notifications List */}
                    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2634] shadow-sm overflow-hidden">
                        {filteredNotifications.length > 0 ? (
                            filteredNotifications.map((notification) => (
                                <Link
                                    key={notification.id}
                                    to={notification.link}
                                    className={`flex items-start gap-4 p-5 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-b border-slate-100 dark:border-slate-700 last:border-0 ${!notification.isRead ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''}`}
                                >
                                    <div className={`flex-shrink-0 size-12 rounded-full ${notification.iconBg} flex items-center justify-center`}>
                                        <Icon name={notification.icon} className={notification.iconColor} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-2">
                                            <h3 className={`font-bold text-[#0d141b] dark:text-white ${!notification.isRead ? 'text-primary' : ''}`}>
                                                {notification.title}
                                            </h3>
                                            {!notification.isRead && (
                                                <span className="flex-shrink-0 size-2 rounded-full bg-primary mt-2"></span>
                                            )}
                                        </div>
                                        <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mt-1">
                                            {notification.message}
                                        </p>
                                        <div className="flex items-center justify-between mt-2">
                                            <p className="text-xs text-slate-400">{notification.time}</p>
                                            {notification.actionText && (
                                                <span className="text-xs font-bold text-primary">
                                                    {notification.actionText} →
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </Link>
                            ))
                        ) : (
                            <div className="p-12 text-center">
                                <Icon name="notifications_off" size={48} className="text-slate-300 dark:text-slate-600 mx-auto mb-4" />
                                <p className="text-slate-500 dark:text-slate-400">Tidak ada notifikasi</p>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Notifications;
