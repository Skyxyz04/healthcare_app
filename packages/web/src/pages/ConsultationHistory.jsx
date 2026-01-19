import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Icon from '../components/ui/Icon';
import { useUserConsultations } from '../hooks';

const ConsultationHistory = () => {
    const { data: apiConsultations = [], isLoading, error } = useUserConsultations();

    // Get consultations from localStorage as fallback
    const [localConsultations, setLocalConsultations] = useState([]);

    useEffect(() => {
        const stored = localStorage.getItem('consultationHistory');
        if (stored) {
            try {
                setLocalConsultations(JSON.parse(stored));
            } catch (e) {
                console.error('Failed to parse consultation history', e);
            }
        }
    }, []);

    // Use API data if available, otherwise use localStorage
    const consultations = apiConsultations.length > 0 ? apiConsultations : localConsultations;

    // Show empty state instead of error when API fails but we have no local data either
    const showEmptyState = !isLoading && consultations.length === 0;
    const showError = error && consultations.length === 0 && localConsultations.length === 0;

    const getStatusBadge = (status) => {
        const statusMap = {
            completed: {
                text: 'Selesai',
                className: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400'
            },
            ongoing: {
                text: 'Berlangsung',
                className: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
            },
            cancelled: {
                text: 'Dibatalkan',
                className: 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
            },
            scheduled: {
                text: 'Terjadwal',
                className: 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400'
            }
        };
        return statusMap[status] || { text: status, className: 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400' };
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return '-';
        try {
            const date = new Date(dateStr);
            return date.toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        } catch {
            return dateStr;
        }
    };

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans text-[#0d141b] dark:text-white transition-colors">
            <Header />

            <main className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
                {/* Breadcrumb */}
                <div className="mb-8 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <Link to="/" className="hover:text-primary">Beranda</Link>
                    <Icon name="chevron_right" size={16} />
                    <Link to="/profile" className="hover:text-primary">Profil</Link>
                    <Icon name="chevron_right" size={16} />
                    <span className="text-primary font-medium">Riwayat Konsultasi</span>
                </div>

                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h1 className="text-2xl font-bold text-[#0d141b] dark:text-white">Riwayat Konsultasi</h1>
                            <p className="text-slate-500 dark:text-slate-400 mt-1">Semua riwayat konsultasi Anda dengan dokter</p>
                        </div>
                        <Link
                            to="/search"
                            className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-full font-bold hover:bg-primary-dark transition-colors"
                        >
                            <Icon name="add" size={20} />
                            Konsultasi Baru
                        </Link>
                    </div>

                    {/* Loading State */}
                    {isLoading && (
                        <div className="text-center py-12">
                            <span className="material-symbols-outlined text-4xl text-primary animate-spin">progress_activity</span>
                            <p className="mt-2 text-slate-500">Memuat riwayat konsultasi...</p>
                        </div>
                    )}

                    {/* Error State - only show if no local data either */}
                    {showError && (
                        <div className="rounded-xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20 p-6 text-center">
                            <Icon name="error" size={48} className="text-red-500 mx-auto mb-4" />
                            <p className="text-red-600 dark:text-red-400">Gagal memuat riwayat konsultasi</p>
                            <button
                                onClick={() => window.location.reload()}
                                className="mt-4 text-primary font-bold hover:underline"
                            >
                                Coba Lagi
                            </button>
                        </div>
                    )}

                    {/* Empty State */}
                    {showEmptyState && !showError && (
                        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2634] p-12 text-center">
                            <div className="size-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                                <Icon name="medical_services" size={40} className="text-primary" />
                            </div>
                            <h3 className="text-xl font-bold text-[#0d141b] dark:text-white mb-2">
                                Belum Ada Konsultasi
                            </h3>
                            <p className="text-slate-500 dark:text-slate-400 mb-6 max-w-md mx-auto">
                                Anda belum pernah melakukan konsultasi dengan dokter. Mulai konsultasi pertama Anda sekarang!
                            </p>
                            <Link
                                to="/search"
                                className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-bold hover:bg-primary-dark transition-colors"
                            >
                                <Icon name="search" size={20} />
                                Cari Dokter
                            </Link>
                        </div>
                    )}

                    {/* Consultation List */}
                    {!isLoading && !showEmptyState && consultations.length > 0 && (
                        <div className="space-y-4">
                            {consultations.map((consultation) => {
                                const statusInfo = getStatusBadge(consultation.status);
                                return (
                                    <div
                                        key={consultation.id}
                                        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2634] p-5 hover:shadow-md transition-shadow"
                                    >
                                        <div className="flex items-start gap-4">
                                            {/* Doctor Avatar */}
                                            <div className="flex-shrink-0">
                                                {consultation.doctor?.image ? (
                                                    <img
                                                        src={consultation.doctor.image}
                                                        alt={consultation.doctor.name}
                                                        className="size-14 rounded-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="size-14 rounded-full bg-primary/10 flex items-center justify-center">
                                                        <Icon name="person" size={28} className="text-primary" />
                                                    </div>
                                                )}
                                            </div>

                                            {/* Consultation Info */}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-start justify-between gap-3">
                                                    <div>
                                                        <h3 className="font-bold text-[#0d141b] dark:text-white">
                                                            {consultation.doctor?.name || `Konsultasi #${consultation.id.slice(-6)}`}
                                                        </h3>
                                                        {consultation.doctor?.specialty && (
                                                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                                                {consultation.doctor.specialty}
                                                            </p>
                                                        )}
                                                    </div>
                                                    <span className={`text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap ${statusInfo.className}`}>
                                                        {statusInfo.text}
                                                    </span>
                                                </div>

                                                <div className="mt-3 flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                                                    <div className="flex items-center gap-1">
                                                        <Icon name="calendar_today" size={16} />
                                                        <span>{formatDate(consultation.createdAt)}</span>
                                                    </div>
                                                    {consultation.type && (
                                                        <div className="flex items-center gap-1">
                                                            <Icon name={consultation.type === 'online' ? 'videocam' : 'location_on'} size={16} />
                                                            <span>{consultation.type === 'online' ? 'Online' : 'Tatap Muka'}</span>
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Diagnosis if completed */}
                                                {consultation.status === 'completed' && consultation.diagnosis && (
                                                    <div className="mt-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800">
                                                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Diagnosis:</p>
                                                        <p className="text-sm text-[#0d141b] dark:text-white line-clamp-2">
                                                            {consultation.diagnosis}
                                                        </p>
                                                    </div>
                                                )}

                                                {/* Actions */}
                                                <div className="mt-4 flex items-center gap-3">
                                                    {consultation.status === 'completed' && (
                                                        <Link
                                                            to={`/summary/${consultation.id}`}
                                                            className="text-sm font-bold text-primary hover:underline flex items-center gap-1"
                                                        >
                                                            <Icon name="description" size={16} />
                                                            Lihat Ringkasan
                                                        </Link>
                                                    )}
                                                    {consultation.status === 'ongoing' && (
                                                        <Link
                                                            to="/doctor-chat"
                                                            className="text-sm font-bold text-white bg-primary px-4 py-2 rounded-full hover:bg-primary-dark transition-colors flex items-center gap-1"
                                                        >
                                                            <Icon name="chat" size={16} />
                                                            Lanjutkan Chat
                                                        </Link>
                                                    )}
                                                    {consultation.doctor?.id && (
                                                        <Link
                                                            to={`/doctor/${consultation.doctor.id}`}
                                                            className="text-sm font-medium text-slate-500 hover:text-primary flex items-center gap-1"
                                                        >
                                                            <Icon name="person" size={16} />
                                                            Profil Dokter
                                                        </Link>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default ConsultationHistory;
