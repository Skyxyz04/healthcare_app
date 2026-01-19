
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import DoctorProfileCard from '../components/cards/DoctorProfileCard';
import DoctorSchedule from '../components/cards/DoctorSchedule';
import PatientReviews from '../components/cards/PatientReviews';
import Icon from '../components/ui/Icon';
import { useDoctor } from '../hooks';
import { mockDoctors } from '../utils/mockData';

const DoctorProfile = () => {
    const { id } = useParams();
    const [activeTab, setActiveTab] = useState('tentang');

    // Fetch doctor from API
    const { data: apiDoctor, isLoading, error } = useDoctor(id);

    // Fallback to mock data if API fails or returns nothing
    const fallbackDoctor = mockDoctors.find(d => d.id === parseInt(id)) || mockDoctors[0];
    const doctor = apiDoctor || fallbackDoctor;

    // Transform API schedule format to component format
    const formatSchedule = (schedules) => {
        if (!schedules || schedules.length === 0) {
            return [
                { day: "Senin", times: ["09:00 - 12:00"] },
                { day: "Rabu", times: ["13:00 - 16:00"] }
            ];
        }

        const dayNames = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
        const grouped = {};

        schedules.forEach(s => {
            const dayName = dayNames[s.dayOfWeek];
            if (!grouped[dayName]) {
                grouped[dayName] = [];
            }
            grouped[dayName].push(`${s.startTime} - ${s.endTime}`);
        });

        return Object.entries(grouped).map(([day, times]) => ({ day, times }));
    };

    // Transform API reviews format to component format
    const formatReviews = (reviews) => {
        if (!reviews || reviews.length === 0) {
            return [
                { id: 1, user: "Anonim", rating: 5, date: "1 hari lalu", comment: "Sangat baik" }
            ];
        }

        return reviews.map(r => ({
            id: r.id,
            user: r.userName || "Anonim",
            rating: r.rating,
            date: formatRelativeDate(r.createdAt),
            comment: r.comment || ""
        }));
    };

    // Format relative date
    const formatRelativeDate = (dateString) => {
        if (!dateString) return "Baru saja";
        const date = new Date(dateString);
        const now = new Date();
        const diffMs = now - date;
        const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

        if (diffDays === 0) return "Hari ini";
        if (diffDays === 1) return "1 hari lalu";
        if (diffDays < 7) return `${diffDays} hari lalu`;
        if (diffDays < 30) return `${Math.floor(diffDays / 7)} minggu lalu`;
        return `${Math.floor(diffDays / 30)} bulan lalu`;
    };

    const tabs = [
        { id: 'tentang', label: 'Tentang' },
        { id: 'jadwal', label: 'Jadwal' },
        { id: 'ulasan', label: 'Ulasan' },
    ];

    // Loading state
    if (isLoading) {
        return (
            <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans text-[#0d141b] dark:text-white transition-colors">
                <Header />
                <main className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
                    <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
                        <div className="h-[500px] rounded-xl bg-slate-200 dark:bg-slate-700 animate-pulse" />
                        <div className="space-y-4">
                            <div className="h-12 rounded-xl bg-slate-200 dark:bg-slate-700 animate-pulse" />
                            <div className="h-[400px] rounded-xl bg-slate-200 dark:bg-slate-700 animate-pulse" />
                        </div>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    // Get schedule and reviews (from API or fallback)
    const schedule = apiDoctor?.schedules
        ? formatSchedule(apiDoctor.schedules)
        : (doctor.schedule || [{ day: "Senin", times: ["09:00 - 12:00"] }, { day: "Rabu", times: ["13:00 - 16:00"] }]);

    const reviews = apiDoctor?.reviews
        ? formatReviews(apiDoctor.reviews)
        : (doctor.reviewList || [{ id: 1, user: "Anonim", rating: 5, date: "1 hari lalu", comment: "Sangat baik" }]);

    // Get hospital name
    const hospitalName = apiDoctor?.hospital?.name || doctor.hospital || "RS Tidak Diketahui";

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans text-[#0d141b] dark:text-white transition-colors">
            <Header />

            <main className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
                {/* Breadcrumb */}
                <div className="mb-8 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <Link to="/" className="hover:text-primary">Beranda</Link>
                    <Icon name="chevron_right" size={16} />
                    <Link to="/search" className="hover:text-primary">Cari Dokter</Link>
                    <Icon name="chevron_right" size={16} />
                    <span className="text-primary font-medium">{doctor.name}</span>
                </div>

                <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
                    {/* Left Column - Sticky Profile */}
                    <div className="h-fit">
                        <DoctorProfileCard doctor={{
                            ...doctor,
                            hospital: hospitalName,
                            reviews: doctor.reviewCount || doctor.reviews,
                            experience: doctor.experienceYears ? `${doctor.experienceYears} Tahun` : doctor.experience,
                            patients: doctor.patientCount ? `${doctor.patientCount}+` : doctor.patients,
                            str: doctor.strNumber || doctor.str,
                        }} />
                    </div>

                    {/* Right Column - Content */}
                    <div className="space-y-8">
                        {/* Tabs */}
                        <div className="sticky top-20 z-10 flex gap-1 rounded-xl bg-white dark:bg-[#1a2634] p-1 shadow-sm border border-slate-200 dark:border-slate-800">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex-1 rounded-lg py-3 text-sm font-medium transition-all ${activeTab === tab.id
                                        ? "bg-primary text-white shadow-sm"
                                        : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                                        }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        {/* Content Sections */}
                        <div className="min-h-[500px]">
                            {activeTab === 'tentang' && (
                                <div className="space-y-6">
                                    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2634] p-6">
                                        <h3 className="mb-4 text-lg font-bold text-[#0d141b] dark:text-white">Tentang Dokter</h3>
                                        <p className="whitespace-pre-line text-slate-600 dark:text-slate-300 leading-relaxed">
                                            {doctor.about || "Dokter ini belum memiliki deskripsi."}
                                        </p>

                                        <div className="mt-8 grid grid-cols-2 gap-6">
                                            <div>
                                                <h4 className="mb-2 text-sm font-bold text-[#0d141b] dark:text-white">Alumni</h4>
                                                <p className="text-slate-600 dark:text-slate-300">{doctor.alumni || "Universitas Indonesia"}</p>
                                            </div>
                                            <div>
                                                <h4 className="mb-2 text-sm font-bold text-[#0d141b] dark:text-white">Nomor STR</h4>
                                                <p className="text-slate-600 dark:text-slate-300">{doctor.strNumber || doctor.str || "1234567890"}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'jadwal' && (
                                <DoctorSchedule
                                    schedule={schedule}
                                    hospital={hospitalName}
                                />
                            )}

                            {activeTab === 'ulasan' && (
                                <PatientReviews reviews={reviews} />
                            )}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default DoctorProfile;
