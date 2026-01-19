
import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import DiagnosisCard from '../components/cards/DiagnosisCard';
import PrescriptionPanel from '../components/cards/PrescriptionPanel';
import Icon from '../components/ui/Icon';

const PostEncounterSummary = () => {
    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans text-[#0d141b] dark:text-white transition-colors">
            <Header />

            <main className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
                {/* Breadcrumb */}
                <div className="mb-8 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <a href="/" className="hover:text-primary">Beranda</a>
                    <Icon name="chevron_right" size={16} />
                    <span className="text-primary font-medium">Ringkasan Medis</span>
                </div>

                <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
                    {/* Left Column - Content */}
                    <div className="space-y-6">
                        <div className="rounded-xl bg-emerald-50 dark:bg-emerald-900/20 p-4 border border-emerald-100 dark:border-emerald-800 flex items-center gap-3 text-emerald-700 dark:text-emerald-300">
                            <Icon name="check_circle" size={24} filled />
                            <div>
                                <h2 className="font-bold">Konsultasi Selesai</h2>
                                <p className="text-sm">Terima kasih telah menggunakan layanan HealthApp.</p>
                            </div>
                        </div>

                        <DiagnosisCard />

                        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2634] p-6 shadow-sm">
                            <h3 className="mb-4 text-lg font-bold text-[#0d141b] dark:text-white">Jadwal Kontrol Berikutnya</h3>
                            <p className="text-slate-500 dark:text-slate-400 mb-4">
                                Tidak ada jadwal kontrol wajib. Namun jika gejala berlanjut dalam 3 hari, segera hubungi dokter kembali.
                            </p>
                            <Link to="/search" className="text-primary font-bold text-sm hover:underline flex items-center gap-1">
                                <Icon name="add" size={16} />
                                Buat Jadwal Kontrol Manual
                            </Link>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-3 mt-6">
                            <Link to="/" className="flex-1 block text-center rounded-xl bg-primary py-3 font-bold text-white hover:bg-primary-dark transition-colors shadow-lg shadow-blue-500/30">
                                Kembali ke Beranda
                            </Link>
                            <Link to="/wallet" className="flex-1 block text-center rounded-xl border border-primary py-3 font-bold text-primary hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors">
                                Lihat Riwayat Konsultasi
                            </Link>
                        </div>
                    </div>

                    {/* Right Column - Prescription */}
                    <div className="h-fit">
                        <PrescriptionPanel />
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default PostEncounterSummary;
