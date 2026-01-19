
import React, { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import FilterSidebar from '../components/layout/FilterSidebar';
import DoctorCard from '../components/cards/DoctorCard';
import Icon from '../components/ui/Icon';
import { useDoctors, useHospitals } from '../hooks';
import { mockDoctors as fallbackDoctors, mockHospitals as fallbackHospitals } from '../utils/mockData';

const DoctorSearch = () => {
    const [searchParams] = useSearchParams();
    const hospitalId = searchParams.get('hospital');

    const [activeSort, setActiveSort] = useState('Rekomendasi');
    const [selectedSpecializations, setSelectedSpecializations] = useState([]);
    const [priceRange, setPriceRange] = useState(200000);
    const [selectedRating, setSelectedRating] = useState(0);

    const sortOptions = ["Rekomendasi", "Terdekat", "Rating Tertinggi", "Harga Terendah"];

    // Build API query params
    const queryParams = useMemo(() => {
        const params = { limit: 50 };

        if (hospitalId) {
            params.hospitalId = hospitalId;
        }
        if (selectedSpecializations.length > 0) {
            params.specialty = selectedSpecializations[0]; // API supports single specialty
        }
        if (selectedRating > 0) {
            params.minRating = selectedRating;
        }
        if (priceRange < 200000) {
            params.maxPrice = priceRange;
        }

        // Map sort options to API params
        switch (activeSort) {
            case 'Rating Tertinggi':
                params.sortBy = 'rating';
                params.sortOrder = 'desc';
                break;
            case 'Harga Terendah':
                params.sortBy = 'price';
                params.sortOrder = 'asc';
                break;
            default:
                params.sortBy = 'rating';
                params.sortOrder = 'desc';
        }

        return params;
    }, [hospitalId, selectedSpecializations, priceRange, selectedRating, activeSort]);

    // Fetch doctors from API
    const { data: apiDoctors, isLoading: doctorsLoading } = useDoctors(queryParams);

    // Fetch hospitals from API
    const { data: apiHospitals } = useHospitals();
    const hospitalsList = apiHospitals?.length > 0 ? apiHospitals : fallbackHospitals;

    // Get current hospital info if filtering by hospital
    const currentHospital = hospitalId
        ? hospitalsList.find(h => h.id === hospitalId || h.id === parseInt(hospitalId))
        : null;

    // Use API data or fallback to mock data with client-side filtering
    const filteredDoctors = useMemo(() => {
        // If API returns data, use it directly (already filtered server-side)
        if (apiDoctors?.length > 0) {
            let result = [...apiDoctors];

            // Additional client-side filtering for multiple specializations
            if (selectedSpecializations.length > 1) {
                result = result.filter(doctor =>
                    selectedSpecializations.some(spec =>
                        doctor.specialty?.toLowerCase().includes(spec.toLowerCase())
                    )
                );
            }

            // Client-side sort for "Terdekat" since API doesn't have location
            if (activeSort === 'Terdekat' && result[0]?.distance) {
                result.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
            }

            return result;
        }

        // Fallback to mock data with full client-side filtering
        let result = [...fallbackDoctors];

        // Filter by hospital if specified
        if (hospitalId) {
            result = result.filter(doctor => doctor.hospitalId === parseInt(hospitalId));
        }

        // Filter by specializations
        if (selectedSpecializations.length > 0) {
            result = result.filter(doctor =>
                selectedSpecializations.some(spec =>
                    doctor.specialty.toLowerCase().includes(spec.toLowerCase())
                )
            );
        }

        // Filter by price
        result = result.filter(doctor => doctor.price <= priceRange);

        // Filter by rating
        if (selectedRating > 0) {
            result = result.filter(doctor => doctor.rating >= selectedRating);
        }

        // Sort
        switch (activeSort) {
            case 'Terdekat':
                result.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
                break;
            case 'Rating Tertinggi':
                result.sort((a, b) => b.rating - a.rating);
                break;
            case 'Harga Terendah':
                result.sort((a, b) => a.price - b.price);
                break;
            default:
                // Rekomendasi - sort by rating then reviews
                result.sort((a, b) => (b.rating * 100 + b.reviews) - (a.rating * 100 + a.reviews));
        }

        return result;
    }, [apiDoctors, hospitalId, selectedSpecializations, priceRange, selectedRating, activeSort]);

    const handleReset = () => {
        setSelectedSpecializations([]);
        setPriceRange(200000);
        setSelectedRating(0);
    };

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans text-[#0d141b] dark:text-white transition-colors">
            <Header />

            <main className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
                {/* Page Header */}
                <div className="mb-8">
                    <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-2">
                        <Link to="/" className="hover:text-primary">Beranda</Link>
                        <Icon name="chevron_right" size={16} />
                        {currentHospital ? (
                            <>
                                <Link to="/hospitals" className="hover:text-primary">Rumah Sakit</Link>
                                <Icon name="chevron_right" size={16} />
                                <span className="text-primary font-medium">{currentHospital.name}</span>
                            </>
                        ) : (
                            <span className="text-primary font-medium">Cari Dokter</span>
                        )}
                    </div>
                    <h1 className="text-2xl font-bold text-[#0d141b] dark:text-white sm:text-3xl">
                        {currentHospital ? `Dokter di ${currentHospital.name}` : 'Temukan Dokter yang Tepat'}
                    </h1>
                    <p className="mt-2 text-slate-500 dark:text-slate-400">
                        {currentHospital
                            ? `Pilih dokter dari ${currentHospital.type} - ${currentHospital.location}`
                            : 'Pilih dari ribuan dokter spesialis berpengalaman'
                        }
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar Filters */}
                    <div className="lg:w-72 flex-shrink-0 hidden lg:block">
                        <FilterSidebar
                            selectedSpecializations={selectedSpecializations}
                            onSpecializationChange={setSelectedSpecializations}
                            priceRange={priceRange}
                            onPriceChange={setPriceRange}
                            selectedRating={selectedRating}
                            onRatingChange={setSelectedRating}
                            onReset={handleReset}
                        />
                    </div>

                    {/* Mobile Filter Button (Visible only on mobile/tablet) */}
                    <button className="lg:hidden flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2634] font-bold">
                        <Icon name="filter_list" />
                        Filter & Urutkan
                    </button>

                    {/* Main Content */}
                    <div className="flex-1">
                        {/* Sorting Chips */}
                        <div className="mb-6 flex overflow-x-auto pb-2 scrollbar-hide gap-3">
                            {sortOptions.map((option) => (
                                <button
                                    key={option}
                                    onClick={() => setActiveSort(option)}
                                    className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all ${activeSort === option
                                        ? "bg-primary text-white shadow-md shadow-blue-500/25"
                                        : "bg-white dark:bg-[#1a2634] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-primary/50"
                                        }`}
                                >
                                    {option}
                                </button>
                            ))}
                        </div>

                        {/* Results count */}
                        <div className="mb-4 text-sm text-slate-500 dark:text-slate-400">
                            {doctorsLoading ? (
                                <span>Memuat dokter...</span>
                            ) : (
                                <>
                                    Menampilkan {filteredDoctors.length} dokter
                                    {selectedSpecializations.length > 0 && (
                                        <span className="ml-2">
                                            • Filter: {selectedSpecializations.join(', ')}
                                        </span>
                                    )}
                                </>
                            )}
                        </div>

                        {/* Doctor Grid */}
                        {doctorsLoading ? (
                            // Loading skeleton
                            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                {[...Array(6)].map((_, i) => (
                                    <div key={i} className="h-[280px] rounded-xl bg-slate-200 dark:bg-slate-700 animate-pulse" />
                                ))}
                            </div>
                        ) : filteredDoctors.length > 0 ? (
                            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                {filteredDoctors.map((doctor) => (
                                    <DoctorCard key={doctor.id} doctor={doctor} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <Icon name="search_off" size={48} className="mx-auto text-slate-300 dark:text-slate-600 mb-4" />
                                <h3 className="text-lg font-bold text-[#0d141b] dark:text-white mb-2">
                                    Tidak ada dokter ditemukan
                                </h3>
                                <p className="text-slate-500 dark:text-slate-400 mb-4">
                                    Coba ubah filter pencarian Anda
                                </p>
                                <button
                                    onClick={handleReset}
                                    className="text-primary font-bold hover:underline"
                                >
                                    Reset Filter
                                </button>
                            </div>
                        )}

                        {/* Pagination */}
                        {filteredDoctors.length > 0 && (
                            <div className="mt-12 flex justify-center">
                                <button className="rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#1a2634] px-6 py-2 text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                                    Muat Lebih Banyak
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default DoctorSearch;
