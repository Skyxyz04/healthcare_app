
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Icon from '../components/ui/Icon';
import { useHospitals } from '../hooks';
import { mockHospitals as fallbackHospitals } from '../utils/mockData';

const Hospitals = () => {
    const [searchTerm, setSearchTerm] = useState('');

    // Fetch hospitals from API
    const { data: apiHospitals, isLoading } = useHospitals({ search: searchTerm || undefined });

    // Use API data or fallback to mock data
    const hospitals = apiHospitals?.length > 0 ? apiHospitals : fallbackHospitals;

    // Filter by search term for fallback data
    const filteredHospitals = apiHospitals?.length > 0
        ? hospitals
        : hospitals.filter(h =>
            h.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            h.location.toLowerCase().includes(searchTerm.toLowerCase())
        );

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans text-[#0d141b] dark:text-white transition-colors">
            <Header />

            <main className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
                {/* Breadcrumb */}
                <div className="mb-8 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <Link to="/" className="hover:text-primary">Beranda</Link>
                    <Icon name="chevron_right" size={16} />
                    <span className="text-primary font-medium">Rumah Sakit</span>
                </div>

                {/* Page Header */}
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-[#0d141b] dark:text-white sm:text-3xl">
                        Rumah Sakit & Klinik
                    </h1>
                    <p className="mt-2 text-slate-500 dark:text-slate-400">
                        Temukan fasilitas kesehatan terdekat dari lokasi Anda
                    </p>
                </div>

                {/* Search Bar */}
                <div className="mb-8 flex gap-4">
                    <div className="relative flex-1">
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Cari rumah sakit atau klinik..."
                            className="w-full h-12 rounded-xl bg-white dark:bg-[#1a2634] px-4 pl-12 text-sm outline-none border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-primary/20 dark:text-white"
                        />
                        <Icon name="search" className="absolute left-4 top-3.5 text-slate-400" size={20} />
                    </div>
                    <button className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1a2634] px-4 font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800">
                        <Icon name="filter_list" size={20} />
                        <span className="hidden sm:inline">Filter</span>
                    </button>
                </div>

                {/* Results count */}
                <div className="mb-4 text-sm text-slate-500 dark:text-slate-400">
                    {isLoading ? (
                        <span>Memuat rumah sakit...</span>
                    ) : (
                        <span>Menampilkan {filteredHospitals.length} fasilitas kesehatan</span>
                    )}
                </div>

                {/* Hospital Grid */}
                {isLoading ? (
                    <div className="grid gap-6 md:grid-cols-2">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="rounded-xl bg-slate-200 dark:bg-slate-700 h-[380px] animate-pulse" />
                        ))}
                    </div>
                ) : filteredHospitals.length > 0 ? (
                    <div className="grid gap-6 md:grid-cols-2">
                        {filteredHospitals.map((hospital) => (
                            <div key={hospital.id} className="group rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1a2634] overflow-hidden hover:border-primary/50 hover:shadow-lg transition-all">
                                <div className="h-48 bg-slate-200 dark:bg-slate-700 relative overflow-hidden">
                                    {hospital.image && (
                                        <img
                                            src={hospital.image}
                                            alt={hospital.name}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                    )}
                                    <div className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-white/90 dark:bg-slate-800/90 px-2 py-1 text-xs font-medium">
                                        <Icon name="star" size={14} filled className="text-amber-500" />
                                        <span className="text-[#0d141b] dark:text-white">{hospital.rating}</span>
                                        <span className="text-slate-400">({hospital.reviewCount || hospital.reviews})</span>
                                    </div>
                                </div>
                                <div className="p-5">
                                    <div className="flex items-start justify-between mb-2">
                                        <div>
                                            <h3 className="font-bold text-[#0d141b] dark:text-white text-lg">{hospital.name}</h3>
                                            <p className="text-sm text-slate-500 dark:text-slate-400">{hospital.type}</p>
                                        </div>
                                        {hospital.distance && (
                                            <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 text-sm">
                                                <Icon name="location_on" size={16} />
                                                <span>{hospital.distance}</span>
                                            </div>
                                        )}
                                    </div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                                        <Icon name="place" size={14} className="inline mr-1" />
                                        {hospital.location}
                                    </p>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {(hospital.facilities || []).map((facility, idx) => (
                                            <span key={idx} className="text-xs bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-1 rounded-full">
                                                {typeof facility === 'object' ? facility.name : facility}
                                            </span>
                                        ))}
                                    </div>
                                    <Link
                                        to={`/search?hospital=${hospital.id}`}
                                        className="block w-full text-center rounded-lg bg-primary py-2.5 text-sm font-bold text-white hover:bg-primary-dark transition-colors"
                                    >
                                        Lihat Dokter
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <Icon name="local_hospital" size={48} className="mx-auto text-slate-300 dark:text-slate-600 mb-4" />
                        <h3 className="text-lg font-bold text-[#0d141b] dark:text-white mb-2">
                            Tidak ada rumah sakit ditemukan
                        </h3>
                        <p className="text-slate-500 dark:text-slate-400">
                            Coba ubah kata kunci pencarian Anda
                        </p>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
};

export default Hospitals;
