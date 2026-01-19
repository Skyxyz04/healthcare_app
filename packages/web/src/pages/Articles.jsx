
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Icon from '../components/ui/Icon';
import { useArticles, useArticleCategories } from '../hooks';

// Fallback mock data for when API is unavailable
const fallbackArticles = [
    {
        id: 1,
        title: "Tips Menjaga Kesehatan Jantung di Usia Muda",
        excerpt: "Penyakit jantung tidak hanya menyerang orang tua. Pelajari cara mencegahnya sejak dini dengan pola hidup sehat...",
        category: "Hidup Sehat",
        author: "dr. Andi Wijaya",
        date: "12 Jan 2026",
        readTime: "5 menit",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDmxcCUlQZyfAGjAYTAlfdjlUroyr8-FDThIt-sAWU2qvhhFCFql3FF-rtXA2YTBSRQGVhTsKh6miBXTyFvmneq-hRnuxgYSInWCM3Mb3cfoFQexJrYdSbiwOvzlUbcjKLrzcwVHgsDCX3Dw1SQ6pr6qhQtqOB0A6Qid8edrzofpjgPg-3nMRsKgfisQRDTKU5Z82VEWKZI3MSMjA8JL_OPfQjd3UONwieMaPcXvebZKohNBdkQi646rDdKHNLbDbBwwZM27FPUsmk"
    },
    {
        id: 2,
        title: "Panduan Lengkap Vaksinasi COVID-19 untuk Anak",
        excerpt: "Vaksinasi COVID-19 untuk anak sudah tersedia. Ketahui jadwal, efek samping, dan persiapan yang perlu dilakukan...",
        category: "Vaksinasi",
        author: "dr. Siti Rahma",
        date: "10 Jan 2026",
        readTime: "8 menit",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCXtt_rx4DismuqO0Shyi1Cu34FT8ITuO3eJrOQvd8Y05lSKwbNnpHiG7Joi0rza1Wu9ISA46t6jaXkVI368YzjqaGzG7eA5sOILLSxQvU6ndOWWpEf_3DliqngAxw1CCZfgIpvqhwqzjT33vnqQszrlyz5pTTdlu2zoTiIYTUdJeMKeSxOfbXQmyIBp0WFI0hpBISxupuv-CSqkErC9Y5iFTCOwJ6xTpAXZamUj3e5aEoRP25Vr7BEV0YJVqHl2iCwjja0xpGOFU"
    },
    {
        id: 3,
        title: "Mengenali Gejala Diabetes Sejak Dini",
        excerpt: "Diabetes merupakan penyakit kronis yang dapat dikontrol jika terdeteksi lebih awal. Kenali gejalanya sekarang...",
        category: "Penyakit",
        author: "dr. Budi Santoso",
        date: "8 Jan 2026",
        readTime: "6 menit",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJquShJtualrRCw8gU5XptyOawH8IOsJz0ECFbkNcKiU8cmTE40krUiXPQwOl9em6Uvhy3apQoOsKZajUAp6rYnzb5yME5UO9SF3MlD3f2kUJVJmtn7blJ1cSYQOlQxU36jAdDLW6lvAEE1jlUlTRcfuFT1SR-5vGsLrUlp2iLOabt6jEBcwaU8t6I4P36Nhc1_TaZscZRh7UCJ29qk2TtH0HPFWxfy0xoxrGc3vuJdXmN-aneIkSRKmljXA-5YXwbEXU9Guv-0qk"
    },
    {
        id: 4,
        title: "Nutrisi Penting untuk Ibu Hamil Trimester Pertama",
        excerpt: "Trimester pertama adalah masa kritis bagi perkembangan janin. Pastikan asupan nutrisi Anda tercukupi...",
        category: "Kehamilan",
        author: "dr. Maya Indah",
        date: "5 Jan 2026",
        readTime: "7 menit",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDmxcCUlQZyfAGjAYTAlfdjlUroyr8-FDThIt-sAWU2qvhhFCFql3FF-rtXA2YTBSRQGVhTsKh6miBXTyFvmneq-hRnuxgYSInWCM3Mb3cfoFQexJrYdSbiwOvzlUbcjKLrzcwVHgsDCX3Dw1SQ6pr6qhQtqOB0A6Qid8edrzofpjgPg-3nMRsKgfisQRDTKU5Z82VEWKZI3MSMjA8JL_OPfQjd3UONwieMaPcXvebZKohNBdkQi646rDdKHNLbDbBwwZM27FPUsmk"
    },
    {
        id: 5,
        title: "Cara Efektif Mengatasi Stres dan Kecemasan",
        excerpt: "Stres kronis dapat berdampak buruk pada kesehatan mental dan fisik. Pelajari teknik relaksasi yang terbukti ampuh...",
        category: "Kesehatan Mental",
        author: "dr. Ahmad Fauzi",
        date: "3 Jan 2026",
        readTime: "10 menit",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCXtt_rx4DismuqO0Shyi1Cu34FT8ITuO3eJrOQvd8Y05lSKwbNnpHiG7Joi0rza1Wu9ISA46t6jaXkVI368YzjqaGzG7eA5sOILLSxQvU6ndOWWpEf_3DliqngAxw1CCZfgIpvqhwqzjT33vnqQszrlyz5pTTdlu2zoTiIYTUdJeMKeSxOfbXQmyIBp0WFI0hpBISxupuv-CSqkErC9Y5iFTCOwJ6xTpAXZamUj3e5aEoRP25Vr7BEV0YJVqHl2iCwjja0xpGOFU"
    },
    {
        id: 6,
        title: "Olahraga Ringan yang Cocok untuk Semua Usia",
        excerpt: "Tidak perlu gym untuk tetap aktif. Berikut olahraga ringan yang bisa dilakukan di rumah tanpa alat khusus...",
        category: "Hidup Sehat",
        author: "dr. Lisa Kusuma",
        date: "1 Jan 2026",
        readTime: "4 menit",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJquShJtualrRCw8gU5XptyOawH8IOsJz0ECFbkNcKiU8cmTE40krUiXPQwOl9em6Uvhy3apQoOsKZajUAp6rYnzb5yME5UO9SF3MlD3f2kUJVJmtn7blJ1cSYQOlQxU36jAdDLW6lvAEE1jlUlTRcfuFT1SR-5vGsLrUlp2iLOabt6jEBcwaU8t6I4P36Nhc1_TaZscZRh7UCJ29qk2TtH0HPFWxfy0xoxrGc3vuJdXmN-aneIkSRKmljXA-5YXwbEXU9Guv-0qk"
    }
];

const defaultCategories = ["Semua", "Hidup Sehat", "Penyakit", "Vaksinasi", "Kehamilan", "Kesehatan Mental"];

const Articles = () => {
    const [selectedCategory, setSelectedCategory] = useState("Semua");

    // Fetch articles from API
    const { data: apiArticles, isLoading: articlesLoading } = useArticles({
        category: selectedCategory !== "Semua" ? selectedCategory : undefined,
        limit: 20
    });

    // Fetch categories from API
    const { data: apiCategories } = useArticleCategories();

    // Use API data or fallback
    const articles = apiArticles?.length > 0 ? apiArticles : fallbackArticles;
    const categories = apiCategories?.length > 0
        ? ["Semua", ...apiCategories]
        : defaultCategories;

    // Filter fallback articles by category (API already filters)
    const filteredArticles = apiArticles?.length > 0
        ? articles
        : (selectedCategory === "Semua"
            ? articles
            : articles.filter(a => a.category === selectedCategory));

    // Format date for API articles
    const formatDate = (dateString) => {
        if (!dateString) return "";
        const date = new Date(dateString);
        return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
    };

    // Get article display data
    const getArticleDisplay = (article) => ({
        ...article,
        displayDate: article.date || formatDate(article.publishedAt),
        excerpt: article.excerpt || article.snippet,
        readTime: article.readTime || "5 menit",
        author: article.author || "Tim Medis HealthApp"
    });

    const featuredArticle = filteredArticles.length > 0 ? getArticleDisplay(filteredArticles[0]) : null;
    const otherArticles = filteredArticles.slice(1).map(getArticleDisplay);

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans text-[#0d141b] dark:text-white transition-colors">
            <Header />

            <main className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
                {/* Breadcrumb */}
                <div className="mb-8 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <Link to="/" className="hover:text-primary">Beranda</Link>
                    <Icon name="chevron_right" size={16} />
                    <span className="text-primary font-medium">Artikel</span>
                </div>

                {/* Page Header */}
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-[#0d141b] dark:text-white sm:text-3xl">
                        Artikel Kesehatan
                    </h1>
                    <p className="mt-2 text-slate-500 dark:text-slate-400">
                        Informasi kesehatan terpercaya dari para ahli
                    </p>
                </div>

                {/* Category Chips */}
                <div className="mb-8 flex overflow-x-auto pb-2 scrollbar-hide gap-3">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all ${selectedCategory === category
                                ? "bg-primary text-white shadow-md shadow-blue-500/25"
                                : "bg-white dark:bg-[#1a2634] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-primary/50"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Loading State */}
                {articlesLoading ? (
                    <div className="space-y-6">
                        <div className="rounded-2xl bg-slate-200 dark:bg-slate-700 h-[300px] animate-pulse" />
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {[...Array(3)].map((_, i) => (
                                <div key={i} className="rounded-xl bg-slate-200 dark:bg-slate-700 h-[280px] animate-pulse" />
                            ))}
                        </div>
                    </div>
                ) : filteredArticles.length > 0 ? (
                    <>
                        {/* Featured Article */}
                        {featuredArticle && (
                            <div className="mb-8 rounded-2xl bg-white dark:bg-[#1a2634] border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                                <div className="grid md:grid-cols-2">
                                    <div className="h-64 md:h-auto bg-slate-200 dark:bg-slate-700">
                                        {featuredArticle.image && (
                                            <img
                                                src={featuredArticle.image}
                                                alt={featuredArticle.title}
                                                className="w-full h-full object-cover"
                                            />
                                        )}
                                    </div>
                                    <div className="p-6 md:p-8 flex flex-col justify-center">
                                        <span className="text-xs font-bold text-primary uppercase tracking-wider mb-2">
                                            {featuredArticle.category}
                                        </span>
                                        <h2 className="text-xl md:text-2xl font-bold text-[#0d141b] dark:text-white mb-3">
                                            {featuredArticle.title}
                                        </h2>
                                        <p className="text-slate-500 dark:text-slate-400 mb-4">
                                            {featuredArticle.excerpt}
                                        </p>
                                        <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                                            <span>{featuredArticle.author}</span>
                                            <span>•</span>
                                            <span>{featuredArticle.displayDate}</span>
                                            <span>•</span>
                                            <span>{featuredArticle.readTime}</span>
                                        </div>
                                        <button className="mt-6 self-start rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white hover:bg-primary-dark transition-colors">
                                            Baca Selengkapnya
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Articles Grid */}
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {otherArticles.map((article) => (
                                <div
                                    key={article.id}
                                    className="group cursor-pointer rounded-xl bg-white dark:bg-[#1a2634] overflow-hidden shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md hover:border-primary/50 transition-all"
                                >
                                    <div className="h-44 bg-slate-200 dark:bg-slate-700 relative overflow-hidden">
                                        {article.image && (
                                            <img
                                                src={article.image}
                                                alt={article.title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            />
                                        )}
                                    </div>
                                    <div className="p-4">
                                        <span className="mb-2 block text-xs font-bold text-primary uppercase tracking-wider">
                                            {article.category}
                                        </span>
                                        <h3 className="mb-2 font-bold text-[#0d141b] dark:text-white line-clamp-2 group-hover:text-primary transition-colors">
                                            {article.title}
                                        </h3>
                                        <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-3">
                                            {article.excerpt}
                                        </p>
                                        <div className="flex items-center justify-between text-xs text-slate-400">
                                            <span>{article.displayDate}</span>
                                            <span>{article.readTime}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                ) : (
                    <div className="text-center py-12">
                        <Icon name="article" size={48} className="mx-auto text-slate-300 dark:text-slate-600 mb-4" />
                        <h3 className="text-lg font-bold text-[#0d141b] dark:text-white mb-2">
                            Tidak ada artikel ditemukan
                        </h3>
                        <p className="text-slate-500 dark:text-slate-400">
                            Coba pilih kategori lain
                        </p>
                    </div>
                )}

                {/* Load More */}
                {filteredArticles.length > 0 && (
                    <div className="mt-12 flex justify-center">
                        <button className="rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#1a2634] px-6 py-2 text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                            Muat Lebih Banyak
                        </button>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
};

export default Articles;
