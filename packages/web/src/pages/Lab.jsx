
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Icon from '../components/ui/Icon';
import { useLabTests, useLabCategories } from '../hooks';

const mockTests = [
    {
        id: 1,
        name: "Paket Cek Darah Lengkap",
        description: "Pemeriksaan darah lengkap termasuk hemoglobin, leukosit, trombosit, dan lainnya",
        category: "Hematologi",
        price: 350000,
        originalPrice: 450000,
        discount: 22,
        duration: "1 Hari",
        homeService: true,
        popular: true,
        includes: ["Hemoglobin", "Leukosit", "Trombosit", "Eritrosit", "Hematokrit"]
    },
    {
        id: 2,
        name: "Panel Lipid (Kolesterol)",
        description: "Pemeriksaan kolesterol total, LDL, HDL, dan trigliserida",
        category: "Kimia Darah",
        price: 275000,
        originalPrice: 350000,
        discount: 21,
        duration: "1 Hari",
        homeService: true,
        popular: true,
        includes: ["Kolesterol Total", "LDL", "HDL", "Trigliserida"]
    },
    {
        id: 3,
        name: "Tes Gula Darah Puasa",
        description: "Pemeriksaan kadar glukosa darah saat puasa",
        category: "Diabetes",
        price: 85000,
        originalPrice: null,
        discount: 0,
        duration: "1 Hari",
        homeService: true,
        popular: false,
        includes: ["Glukosa Puasa"]
    },
    {
        id: 4,
        name: "Panel Fungsi Hati",
        description: "SGOT, SGPT, bilirubin, dan protein total",
        category: "Kimia Darah",
        price: 320000,
        originalPrice: 400000,
        discount: 20,
        duration: "1 Hari",
        homeService: true,
        popular: false,
        includes: ["SGOT", "SGPT", "Bilirubin Total", "Bilirubin Direk", "Protein Total", "Albumin"]
    },
    {
        id: 5,
        name: "Panel Fungsi Ginjal",
        description: "Ureum, kreatinin, dan eGFR",
        category: "Kimia Darah",
        price: 280000,
        originalPrice: 350000,
        discount: 20,
        duration: "1 Hari",
        homeService: true,
        popular: false,
        includes: ["Ureum", "Kreatinin", "eGFR", "Asam Urat"]
    },
    {
        id: 6,
        name: "Paket Medical Check Up",
        description: "Pemeriksaan kesehatan menyeluruh termasuk fisik, laboratorium, dan radiologi",
        category: "Paket Lengkap",
        price: 1500000,
        originalPrice: 2000000,
        discount: 25,
        duration: "2-3 Hari",
        homeService: false,
        popular: true,
        includes: ["Darah Lengkap", "Urine Lengkap", "Fungsi Hati", "Fungsi Ginjal", "Lipid Profile", "Rontgen Dada", "EKG"]
    },
    {
        id: 7,
        name: "Tes COVID-19 PCR",
        description: "Pemeriksaan COVID-19 dengan metode PCR akurat",
        category: "Infeksi",
        price: 275000,
        originalPrice: 350000,
        discount: 21,
        duration: "1 Hari",
        homeService: true,
        popular: false,
        includes: ["SARS-CoV-2 PCR"]
    },
    {
        id: 8,
        name: "Panel Tiroid",
        description: "TSH, T3, T4, dan Free T4",
        category: "Hormon",
        price: 450000,
        originalPrice: 550000,
        discount: 18,
        duration: "2 Hari",
        homeService: true,
        popular: false,
        includes: ["TSH", "T3", "T4", "Free T4"]
    },
    {
        id: 9,
        name: "Tes Alergi Panel 33",
        description: "Pemeriksaan alergi terhadap 33 jenis alergen umum",
        category: "Imunologi",
        price: 850000,
        originalPrice: 1000000,
        discount: 15,
        duration: "3-5 Hari",
        homeService: true,
        popular: false,
        includes: ["Food Panel", "Inhalant Panel", "Total IgE"]
    },
    {
        id: 10,
        name: "Tes Hepatitis B",
        description: "Pemeriksaan infeksi dan kekebalan Hepatitis B",
        category: "Infeksi",
        price: 195000,
        originalPrice: 250000,
        discount: 22,
        duration: "1 Hari",
        homeService: true,
        popular: false,
        includes: ["HBsAg", "Anti-HBs"]
    }
];

const categories = ["Semua", "Hematologi", "Kimia Darah", "Diabetes", "Hormon", "Infeksi", "Imunologi", "Paket Lengkap"];

const Lab = () => {
    const navigate = useNavigate();
    const [activeCategory, setActiveCategory] = useState("Semua");
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedTest, setSelectedTest] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [bookingStep, setBookingStep] = useState(1);
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedTime, setSelectedTime] = useState("");
    const [serviceType, setServiceType] = useState("home");
    const [cart, setCart] = useState([]);

    // Fetch lab tests from API with fallback to mock data
    const { data: apiTests, isLoading } = useLabTests({
        category: activeCategory !== "Semua" ? activeCategory : undefined,
        search: searchQuery || undefined,
    });

    // Use API data if available, otherwise use mock data
    const allTests = apiTests?.length > 0 ? apiTests : mockTests;

    // Filter tests based on category and search (for mock data fallback)
    const filteredTests = allTests.filter(test => {
        const matchCategory = activeCategory === "Semua" || test.category === activeCategory;
        const matchSearch = test.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            test.description?.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCategory && matchSearch;
    });

    // Available time slots
    const timeSlots = ["08:00", "09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00"];

    // Generate next 7 days for date selection
    const getAvailableDates = () => {
        const dates = [];
        for (let i = 1; i <= 7; i++) {
            const date = new Date();
            date.setDate(date.getDate() + i);
            dates.push({
                value: date.toISOString().split('T')[0],
                label: date.toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short' })
            });
        }
        return dates;
    };

    const handleOrderClick = (test) => {
        setSelectedTest(test);
        setBookingStep(1);
        setSelectedDate("");
        setSelectedTime("");
        setServiceType(test.homeService ? "home" : "visit");
        setShowModal(true);
    };

    const handleAddToCart = () => {
        if (!cart.find(item => item.id === selectedTest.id)) {
            setCart([...cart, selectedTest]);
        }
        setShowModal(false);
    };

    const handleProceedToPayment = () => {
        setShowModal(false);
        navigate('/payment/lab', {
            state: {
                from: 'lab',
                test: selectedTest,
                date: selectedDate,
                time: selectedTime,
                serviceType: serviceType,
                total: selectedTest.price + (serviceType === 'home' ? 25000 : 0)
            }
        });
    };

    const removeFromCart = (testId) => {
        setCart(cart.filter(item => item.id !== testId));
    };

    const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans text-[#0d141b] dark:text-white transition-colors">
            <Header />

            <main className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
                {/* Breadcrumb */}
                <div className="mb-8 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <Link to="/" className="hover:text-primary">Beranda</Link>
                    <Icon name="chevron_right" size={16} />
                    <span className="text-purple-600 font-medium">Lab & Tes</span>
                </div>

                {/* Hero Banner */}
                <div className="mb-8 relative overflow-hidden rounded-2xl bg-gradient-to-r from-purple-600 via-purple-500 to-indigo-600 p-8 text-white">
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -translate-y-1/2 translate-x-1/2"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full translate-y-1/2 -translate-x-1/2"></div>
                    </div>
                    <div className="relative z-10 max-w-2xl">
                        <h1 className="text-3xl font-bold sm:text-4xl mb-3">
                            Lab & Tes Kesehatan
                        </h1>
                        <p className="text-purple-100 text-lg mb-6">
                            Periksa kesehatan Anda dengan mudah. Layanan home service tersedia untuk kenyamanan Anda.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                                <Icon name="verified" size={18} />
                                <span className="text-sm font-medium">Lab Terakreditasi</span>
                            </div>
                            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                                <Icon name="home" size={18} />
                                <span className="text-sm font-medium">Home Service</span>
                            </div>
                            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                                <Icon name="schedule" size={18} />
                                <span className="text-sm font-medium">Hasil 1-2 Hari</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Features */}
                <div className="mb-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                        { icon: "home", title: "Home Service", desc: "Tes dari rumah", color: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600" },
                        { icon: "verified", title: "Lab Terakreditasi", desc: "Hasil akurat", color: "bg-blue-100 dark:bg-blue-900/30 text-blue-600" },
                        { icon: "schedule", title: "Hasil Cepat", desc: "1-2 hari kerja", color: "bg-amber-100 dark:bg-amber-900/30 text-amber-600" },
                        { icon: "lock", title: "Privasi Terjaga", desc: "Data aman", color: "bg-rose-100 dark:bg-rose-900/30 text-rose-600" }
                    ].map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-3 rounded-xl bg-white dark:bg-[#1a2634] p-4 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow">
                            <div className={`size-12 rounded-xl ${feature.color} flex items-center justify-center`}>
                                <Icon name={feature.icon} size={24} />
                            </div>
                            <div>
                                <p className="font-bold text-sm text-[#0d141b] dark:text-white">{feature.title}</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400">{feature.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Search */}
                <div className="mb-6 relative">
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Cari jenis tes atau pemeriksaan..."
                        className="w-full h-14 rounded-xl bg-white dark:bg-[#1a2634] px-4 pl-12 text-sm outline-none border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 dark:text-white transition-all"
                    />
                    <Icon name="search" className="absolute left-4 top-4 text-slate-400" size={22} />
                    {searchQuery && (
                        <button
                            onClick={() => setSearchQuery("")}
                            className="absolute right-4 top-4 text-slate-400 hover:text-slate-600"
                        >
                            <Icon name="close" size={22} />
                        </button>
                    )}
                </div>

                {/* Category Chips */}
                <div className="mb-8 flex overflow-x-auto pb-2 scrollbar-hide gap-3">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition-all ${activeCategory === category
                                ? "bg-purple-600 text-white shadow-lg shadow-purple-500/25"
                                : "bg-white dark:bg-[#1a2634] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-purple-500/50 hover:text-purple-600"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Results Count */}
                <div className="mb-6 flex items-center justify-between">
                    <p className="text-slate-500 dark:text-slate-400">
                        Menampilkan <span className="font-bold text-[#0d141b] dark:text-white">{filteredTests.length}</span> tes
                    </p>
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-slate-500">Urutkan:</span>
                        <select className="bg-white dark:bg-[#1a2634] border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-purple-500/20">
                            <option>Populer</option>
                            <option>Harga Terendah</option>
                            <option>Harga Tertinggi</option>
                            <option>Nama A-Z</option>
                        </select>
                    </div>
                </div>

                {/* Tests Grid */}
                <div className="grid gap-5 md:grid-cols-2">
                    {filteredTests.map((test) => (
                        <div
                            key={test.id}
                            className="group rounded-2xl bg-white dark:bg-[#1a2634] p-6 shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:border-purple-500/50 transition-all duration-300"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex-1">
                                    <div className="flex flex-wrap items-center gap-2 mb-2">
                                        <span className="text-xs font-medium text-purple-600 bg-purple-50 dark:bg-purple-900/30 px-3 py-1 rounded-full">
                                            {test.category}
                                        </span>
                                        {test.popular && (
                                            <span className="text-xs font-medium text-amber-600 bg-amber-50 dark:bg-amber-900/30 px-3 py-1 rounded-full flex items-center gap-1">
                                                <Icon name="trending_up" size={12} />
                                                Populer
                                            </span>
                                        )}
                                        {test.homeService && (
                                            <span className="text-xs font-medium text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 px-3 py-1 rounded-full flex items-center gap-1">
                                                <Icon name="home" size={12} />
                                                Home Service
                                            </span>
                                        )}
                                    </div>
                                    <h3 className="font-bold text-[#0d141b] dark:text-white text-lg group-hover:text-purple-600 transition-colors">
                                        {test.name}
                                    </h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                                        {test.description}
                                    </p>
                                </div>
                                {test.discount > 0 && (
                                    <span className="bg-gradient-to-r from-red-500 to-rose-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm">
                                        -{test.discount}%
                                    </span>
                                )}
                            </div>

                            {/* Includes */}
                            <div className="mb-4">
                                <p className="text-xs text-slate-400 mb-2">Termasuk:</p>
                                <div className="flex flex-wrap gap-1.5">
                                    {test.includes.slice(0, 4).map((item, idx) => (
                                        <span key={idx} className="text-xs bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-1 rounded">
                                            {item}
                                        </span>
                                    ))}
                                    {test.includes.length > 4 && (
                                        <span className="text-xs text-purple-600 px-2 py-1">
                                            +{test.includes.length - 4} lainnya
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="flex items-center gap-4 mb-4 text-sm text-slate-500 dark:text-slate-400">
                                <div className="flex items-center gap-1.5">
                                    <Icon name="schedule" size={16} />
                                    <span>Hasil: {test.duration}</span>
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-700">
                                <div>
                                    <span className="text-2xl font-bold text-purple-600">
                                        Rp {test.price.toLocaleString('id-ID')}
                                    </span>
                                    {test.originalPrice && (
                                        <span className="ml-2 text-sm text-slate-400 line-through">
                                            Rp {test.originalPrice.toLocaleString('id-ID')}
                                        </span>
                                    )}
                                </div>
                                <button
                                    onClick={() => handleOrderClick(test)}
                                    className="rounded-xl bg-purple-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-purple-700 transition-colors shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40"
                                >
                                    Pesan Sekarang
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Empty State */}
                {filteredTests.length === 0 && (
                    <div className="text-center py-16">
                        <Icon name="science" size={64} className="text-slate-300 dark:text-slate-600 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-[#0d141b] dark:text-white mb-2">Tes tidak ditemukan</h3>
                        <p className="text-slate-500 dark:text-slate-400">Coba ubah filter atau kata kunci pencarian Anda</p>
                        <button
                            onClick={() => { setActiveCategory("Semua"); setSearchQuery(""); }}
                            className="mt-4 text-purple-600 font-bold hover:underline"
                        >
                            Reset Filter
                        </button>
                    </div>
                )}

                {/* Load More */}
                {filteredTests.length > 0 && (
                    <div className="mt-12 flex justify-center">
                        <button className="rounded-full border-2 border-purple-600 bg-transparent px-8 py-3 text-sm font-bold text-purple-600 hover:bg-purple-600 hover:text-white transition-all">
                            Muat Lebih Banyak
                        </button>
                    </div>
                )}

                {/* How It Works */}
                <div className="mt-16 rounded-2xl bg-gradient-to-br from-slate-50 to-purple-50 dark:from-slate-800 dark:to-purple-900/20 p-8">
                    <h2 className="text-2xl font-bold text-[#0d141b] dark:text-white text-center mb-8">
                        Cara Pemesanan
                    </h2>
                    <div className="grid md:grid-cols-4 gap-6">
                        {[
                            { icon: "search", step: "1", title: "Pilih Tes", desc: "Pilih jenis pemeriksaan yang Anda butuhkan" },
                            { icon: "calendar_month", step: "2", title: "Jadwalkan", desc: "Tentukan tanggal dan waktu yang sesuai" },
                            { icon: "payments", step: "3", title: "Bayar", desc: "Lakukan pembayaran dengan berbagai metode" },
                            { icon: "local_shipping", step: "4", title: "Tes & Hasil", desc: "Tim kami akan datang atau Anda datang ke lab" }
                        ].map((item, idx) => (
                            <div key={idx} className="text-center">
                                <div className="relative mx-auto w-16 h-16 mb-4">
                                    <div className="absolute inset-0 bg-purple-600 rounded-2xl rotate-6"></div>
                                    <div className="relative flex items-center justify-center w-full h-full bg-white dark:bg-[#1a2634] rounded-2xl shadow-lg">
                                        <Icon name={item.icon} size={28} className="text-purple-600" />
                                    </div>
                                    <span className="absolute -top-2 -right-2 w-6 h-6 bg-purple-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
                                        {item.step}
                                    </span>
                                </div>
                                <h3 className="font-bold text-[#0d141b] dark:text-white mb-1">{item.title}</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            <Footer />

            {/* Floating Cart Button */}
            {cart.length > 0 && (
                <div className="fixed bottom-6 right-6 z-40">
                    <button
                        onClick={() => setShowModal(true)}
                        className="flex items-center gap-3 bg-purple-600 text-white px-6 py-4 rounded-2xl shadow-2xl shadow-purple-500/40 hover:bg-purple-700 transition-all animate-bounce"
                    >
                        <div className="relative">
                            <Icon name="shopping_cart" size={24} />
                            <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-xs font-bold rounded-full flex items-center justify-center">
                                {cart.length}
                            </span>
                        </div>
                        <span className="font-bold">Rp {cartTotal.toLocaleString('id-ID')}</span>
                    </button>
                </div>
            )}

            {/* Booking Modal */}
            {showModal && selectedTest && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-white dark:bg-[#1a2634] rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
                        {/* Modal Header */}
                        <div className="sticky top-0 bg-white dark:bg-[#1a2634] p-6 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
                            <h2 className="text-xl font-bold text-[#0d141b] dark:text-white">
                                {bookingStep === 1 ? "Detail Pemeriksaan" : "Pilih Jadwal"}
                            </h2>
                            <button
                                onClick={() => setShowModal(false)}
                                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                            >
                                <Icon name="close" size={24} className="text-slate-500" />
                            </button>
                        </div>

                        <div className="p-6">
                            {bookingStep === 1 && (
                                <>
                                    {/* Test Info */}
                                    <div className="mb-6">
                                        <div className="flex items-start gap-4">
                                            <div className="size-14 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center flex-shrink-0">
                                                <Icon name="science" size={28} className="text-purple-600" />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-lg text-[#0d141b] dark:text-white">{selectedTest.name}</h3>
                                                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{selectedTest.description}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Includes */}
                                    <div className="mb-6">
                                        <h4 className="font-bold text-[#0d141b] dark:text-white mb-3">Yang Termasuk:</h4>
                                        <div className="grid grid-cols-2 gap-2">
                                            {selectedTest.includes.map((item, idx) => (
                                                <div key={idx} className="flex items-center gap-2">
                                                    <Icon name="check_circle" size={16} className="text-emerald-500" />
                                                    <span className="text-sm text-slate-600 dark:text-slate-300">{item}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Service Type */}
                                    <div className="mb-6">
                                        <h4 className="font-bold text-[#0d141b] dark:text-white mb-3">Tipe Layanan:</h4>
                                        <div className="grid grid-cols-2 gap-3">
                                            <button
                                                onClick={() => setServiceType("home")}
                                                disabled={!selectedTest.homeService}
                                                className={`p-4 rounded-xl border-2 text-left transition-all ${serviceType === "home"
                                                    ? "border-purple-600 bg-purple-50 dark:bg-purple-900/20"
                                                    : "border-slate-200 dark:border-slate-700"
                                                    } ${!selectedTest.homeService ? "opacity-50 cursor-not-allowed" : ""}`}
                                            >
                                                <Icon name="home" size={24} className={serviceType === "home" ? "text-purple-600" : "text-slate-400"} />
                                                <p className="font-bold text-[#0d141b] dark:text-white mt-2">Home Service</p>
                                                <p className="text-xs text-slate-500">+Rp 25.000</p>
                                            </button>
                                            <button
                                                onClick={() => setServiceType("visit")}
                                                className={`p-4 rounded-xl border-2 text-left transition-all ${serviceType === "visit"
                                                    ? "border-purple-600 bg-purple-50 dark:bg-purple-900/20"
                                                    : "border-slate-200 dark:border-slate-700"
                                                    }`}
                                            >
                                                <Icon name="local_hospital" size={24} className={serviceType === "visit" ? "text-purple-600" : "text-slate-400"} />
                                                <p className="font-bold text-[#0d141b] dark:text-white mt-2">Kunjungi Lab</p>
                                                <p className="text-xs text-slate-500">Gratis</p>
                                            </button>
                                        </div>
                                    </div>

                                    {/* Price Summary */}
                                    <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4 mb-6">
                                        <div className="flex justify-between mb-2">
                                            <span className="text-slate-500 dark:text-slate-400">Harga Tes</span>
                                            <span className="font-medium text-[#0d141b] dark:text-white">Rp {selectedTest.price.toLocaleString('id-ID')}</span>
                                        </div>
                                        {serviceType === "home" && (
                                            <div className="flex justify-between mb-2">
                                                <span className="text-slate-500 dark:text-slate-400">Biaya Home Service</span>
                                                <span className="font-medium text-[#0d141b] dark:text-white">Rp 25.000</span>
                                            </div>
                                        )}
                                        <div className="flex justify-between pt-3 border-t border-slate-200 dark:border-slate-700">
                                            <span className="font-bold text-[#0d141b] dark:text-white">Total</span>
                                            <span className="font-bold text-xl text-purple-600">
                                                Rp {(selectedTest.price + (serviceType === "home" ? 25000 : 0)).toLocaleString('id-ID')}
                                            </span>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => setBookingStep(2)}
                                        className="w-full rounded-xl bg-purple-600 py-4 font-bold text-white hover:bg-purple-700 transition-colors shadow-lg shadow-purple-500/30"
                                    >
                                        Pilih Jadwal
                                    </button>
                                </>
                            )}

                            {bookingStep === 2 && (
                                <>
                                    {/* Date Selection */}
                                    <div className="mb-6">
                                        <h4 className="font-bold text-[#0d141b] dark:text-white mb-3">Pilih Tanggal:</h4>
                                        <div className="grid grid-cols-4 gap-2">
                                            {getAvailableDates().map((date) => (
                                                <button
                                                    key={date.value}
                                                    onClick={() => setSelectedDate(date.value)}
                                                    className={`p-3 rounded-xl border-2 text-center transition-all ${selectedDate === date.value
                                                        ? "border-purple-600 bg-purple-50 dark:bg-purple-900/20"
                                                        : "border-slate-200 dark:border-slate-700 hover:border-purple-500/50"
                                                        }`}
                                                >
                                                    <p className="text-xs text-slate-500 dark:text-slate-400">{date.label.split(' ')[0]}</p>
                                                    <p className="font-bold text-[#0d141b] dark:text-white">{date.label.split(' ')[1]}</p>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400">{date.label.split(' ')[2]}</p>
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Time Selection */}
                                    <div className="mb-6">
                                        <h4 className="font-bold text-[#0d141b] dark:text-white mb-3">Pilih Waktu:</h4>
                                        <div className="grid grid-cols-4 gap-2">
                                            {timeSlots.map((time) => (
                                                <button
                                                    key={time}
                                                    onClick={() => setSelectedTime(time)}
                                                    className={`p-3 rounded-xl border-2 text-center transition-all ${selectedTime === time
                                                        ? "border-purple-600 bg-purple-50 dark:bg-purple-900/20 text-purple-600 font-bold"
                                                        : "border-slate-200 dark:border-slate-700 hover:border-purple-500/50"
                                                        }`}
                                                >
                                                    {time}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Summary */}
                                    <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4 mb-6">
                                        <h4 className="font-bold text-[#0d141b] dark:text-white mb-3">Ringkasan Pesanan</h4>
                                        <div className="space-y-2 text-sm">
                                            <div className="flex justify-between">
                                                <span className="text-slate-500">Tes</span>
                                                <span className="font-medium text-[#0d141b] dark:text-white">{selectedTest.name}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-slate-500">Layanan</span>
                                                <span className="font-medium text-[#0d141b] dark:text-white">{serviceType === "home" ? "Home Service" : "Kunjungi Lab"}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-slate-500">Jadwal</span>
                                                <span className="font-medium text-[#0d141b] dark:text-white">
                                                    {selectedDate && selectedTime
                                                        ? `${new Date(selectedDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}, ${selectedTime}`
                                                        : "-"
                                                    }
                                                </span>
                                            </div>
                                            <div className="flex justify-between pt-3 border-t border-slate-200 dark:border-slate-700">
                                                <span className="font-bold text-[#0d141b] dark:text-white">Total</span>
                                                <span className="font-bold text-xl text-purple-600">
                                                    Rp {(selectedTest.price + (serviceType === "home" ? 25000 : 0)).toLocaleString('id-ID')}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex gap-3">
                                        <button
                                            onClick={() => setBookingStep(1)}
                                            className="flex-1 rounded-xl border-2 border-slate-300 dark:border-slate-600 py-4 font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                                        >
                                            Kembali
                                        </button>
                                        <button
                                            onClick={handleProceedToPayment}
                                            disabled={!selectedDate || !selectedTime}
                                            className="flex-1 rounded-xl bg-purple-600 py-4 font-bold text-white hover:bg-purple-700 transition-colors shadow-lg shadow-purple-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            Bayar Sekarang
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Lab;
