
import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ServiceCard from '../components/cards/ServiceCard';
import DoctorCard from '../components/cards/DoctorCard';
import Icon from '../components/ui/Icon';
import { useDoctors, useArticles } from '../hooks';
import { mockServices, mockDoctors as fallbackDoctors, mockArticles as fallbackArticles } from '../utils/mockData';

const Dashboard = () => {
    const scrollContainerRef = useRef(null);

    // Fetch doctors from API with fallback to mock data
    const { data: apiDoctors, isLoading: doctorsLoading } = useDoctors({ limit: 9 });
    const doctors = apiDoctors?.length > 0 ? apiDoctors : fallbackDoctors;

    // Fetch articles from API with fallback to mock data
    const { data: apiArticles, isLoading: articlesLoading } = useArticles({ limit: 3 });
    const articles = apiArticles?.length > 0 ? apiArticles : fallbackArticles;

    const scroll = (direction) => {
        if (scrollContainerRef.current) {
            const { current } = scrollContainerRef;
            const scrollAmount = 300;
            if (direction === 'left') {
                current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            } else {
                current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        }
    };

    // Format date for articles from API
    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
    };

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans text-[#0d141b] dark:text-white transition-colors">
            <Header />

            <main className="mx-auto w-full max-w-[1280px] px-4 space-y-8 py-8 sm:px-6 lg:px-8">
                {/* Hero Section */}
                <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 px-6 py-12 text-white shadow-lg sm:px-12 md:py-16">
                    <div className="relative z-10 max-w-2xl">
                        <h1 className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
                            Solusi Kesehatan Terpercaya dalam Satu Aplikasi
                        </h1>
                        <p className="mt-4 text-base text-blue-100 sm:text-lg">
                            Konsultasi dengan dokter spesialis, beli obat asli, dan booking pemeriksaan lab tanpa antre.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-4">
                            <Link to="/search" className="rounded-full bg-white px-6 py-3 text-sm font-bold text-blue-700 hover:bg-blue-50 transition-colors">
                                Cari Dokter Sekarang
                            </Link>
                            <Link to="/wallet" className="rounded-full border border-blue-300 bg-transparent px-6 py-3 text-sm font-bold text-white hover:bg-white/10 transition-colors">
                                Lihat Promo
                            </Link>
                        </div>
                    </div>
                    {/* Decorative Background Elements */}
                    <div className="absolute -right-20 -top-20 size-96 rounded-full bg-white/10 blur-3xl"></div>
                    <div className="absolute -bottom-20 right-20 size-64 rounded-full bg-blue-400/20 blur-3xl"></div>
                </section>

                {/* Main Services Grid */}
                <section>
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="text-xl font-bold text-[#0d141b] dark:text-white">Layanan Utama</h2>
                    </div>
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                        {mockServices.map((service) => (
                            <ServiceCard key={service.id} service={service} />
                        ))}
                    </div>
                </section>

                {/* Doctor Carousel */}
                <section>
                    <div className="mb-4 flex items-center justify-between">
                        <div>
                            <h2 className="text-xl font-bold text-[#0d141b] dark:text-white">Dokter Online</h2>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Siap melayani konsultasi sekarang</p>
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={() => scroll('left')}
                                className="flex size-8 items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1a2634] hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                            >
                                <Icon name="chevron_left" size={20} />
                            </button>
                            <button
                                onClick={() => scroll('right')}
                                className="flex size-8 items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1a2634] hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                            >
                                <Icon name="chevron_right" size={20} />
                            </button>
                        </div>
                    </div>

                    <div
                        ref={scrollContainerRef}
                        className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {doctorsLoading ? (
                            // Loading skeleton
                            [...Array(5)].map((_, i) => (
                                <div key={i} className="min-w-[280px] h-[200px] rounded-xl bg-slate-200 dark:bg-slate-700 animate-pulse" />
                            ))
                        ) : (
                            doctors.map((doctor) => (
                                <DoctorCard key={doctor.id} doctor={doctor} />
                            ))
                        )}
                    </div>
                </section>

                {/* Health Articles Preview */}
                <section>
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="text-xl font-bold text-[#0d141b] dark:text-white">Artikel Kesehatan Terbaru</h2>
                        <Link to="/articles" className="text-sm font-bold text-primary hover:underline">Lihat Semua</Link>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-3">
                        {articlesLoading ? (
                            // Loading skeleton
                            [...Array(3)].map((_, i) => (
                                <div key={i} className="rounded-xl bg-slate-200 dark:bg-slate-700 h-[280px] animate-pulse" />
                            ))
                        ) : (
                            articles.map((article) => (
                                <Link to="/articles" key={article.id} className="group rounded-xl bg-white dark:bg-[#1a2634] overflow-hidden shadow-sm hover:shadow-md transition-all">
                                    <div className="h-40 bg-slate-200 dark:bg-slate-700 relative overflow-hidden">
                                        {article.image && (
                                            <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
                                        )}
                                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20"></div>
                                        <div className="absolute bottom-2 left-2 rounded-full bg-white/90 dark:bg-slate-800/90 px-2 py-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                                            {article.date || formatDate(article.publishedAt)}
                                        </div>
                                    </div>
                                    <div className="p-4">
                                        <span className="mb-2 block text-xs font-bold text-primary uppercase tracking-wider">{article.category}</span>
                                        <h3 className="mb-2 font-bold text-[#0d141b] dark:text-white line-clamp-2 group-hover:text-primary transition-colors">
                                            {article.title}
                                        </h3>
                                        <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2">
                                            {article.snippet}
                                        </p>
                                    </div>
                                </Link>
                            ))
                        )}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default Dashboard;
