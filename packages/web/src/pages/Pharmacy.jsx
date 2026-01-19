
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Icon from '../components/ui/Icon';
import { useProducts, usePharmacyCategories } from '../hooks';
import { useCart } from '../contexts/CartContext';

const mockProducts = [
    {
        id: 1,
        name: "Paracetamol 500mg",
        description: "Obat pereda nyeri dan demam",
        category: "Obat Bebas",
        price: 15000,
        originalPrice: 18000,
        discount: 17,
        rating: 4.8,
        sold: 1200,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCBm9Qkj5uBUrg2qGo2301tc0rPI2FE6AB5Kc3ztMd-vT7BbX6kB_mPyMNxwNVUr0CEnp99JiypYHh3qEy6lkHMRm3I4PMJkhCceIty-ettBG9lZR88RfApXysjilDhmW-CDFtOgS6CjJPJO6htmeTzg7GUq9-ahTzv1FBhhn_HUwDTc9yCo-9dRMezszDxku1Usyd64IajX9xrhDnnHPvabXK0_5yVYZ6p35GPW6EGvTwqKf4fHMBylWOEgrQ2TSNRTA9TJj1rClg"
    },
    {
        id: 2,
        name: "Vitamin C 1000mg",
        description: "Suplemen daya tahan tubuh",
        category: "Vitamin",
        price: 85000,
        originalPrice: 95000,
        discount: 11,
        rating: 4.9,
        sold: 3500,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBxicDCbR93mGg7ZeSLEDV5I0E3nbc3-qQOBiB_m54Q4NIgrqv-sj1o1kvWoKCYIChR1Sf8P2guvqY733o_AKZ7l561myqf7ML06-Fo-Kba2eGkt7WBqHPQ8fVV0kStu9FK4Rt3aRrbLOdc3YvBq_GHPLbr1UPW-wVHCeM-U08_MKHSZDXBysuDeOny8i8xLdfT1nNpQeChcWrmfwpMqfAeCN4_eU_Lub1rSYiAUPmGqTd8gLSfWpZt5YI6NV5-YxojrBVZwrgEb6c"
    },
    {
        id: 3,
        name: "Minyak Kayu Putih",
        description: "Redakan batuk dan pilek",
        category: "Herbal",
        price: 25000,
        originalPrice: null,
        discount: 0,
        rating: 4.7,
        sold: 890,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAni4EirbEnjXAZc0ErRsGQO4PbmQ7mP4_T0CBv8pDlFE3Gam2n9YPZA7kr_jfKx6zUSlRdxQ_WL4PasC9AJSPZHKD1NRvCPTuQOHyK_bXhIFjMaTiPd72Sef-h4EtwjFgX7dseMQY9f7AmDVKPP7F1Smt7_L5B290IxPrh-DlRlL49DQ2mm1w34NdhUOEPBPUJmHPQNkr94gDuVod4oUF_bV16zj0s2MQtQE3Z8G9ETBaWluB0v-ThUVtnUOD4jtU_Gx39fMYJKhc"
    },
    {
        id: 4,
        name: "Omeprazole 20mg",
        description: "Obat maag dan asam lambung",
        category: "Obat Resep",
        price: 45000,
        originalPrice: 55000,
        discount: 18,
        rating: 4.6,
        sold: 650,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBilSaZcjE6hBxiPwqUz623amkWI4UtJWRIxcUvO1VNK7cdBF5wsjaAcLWibDpRqUu7Ef9OUPepyl0Ydx9WkQbIk3AIOiE8xOUrKj2-QAYQJ6U1A4WLpZVV4gKUssARxZktY2ZlKdp4_Ey5XIhuWjJ9HkP6jYC4gbsfPDB8StNMIoYylKTqFeegJwHfzvBmqFFUyqDsMK187EhTgVJCdUxPx_C6v9wzCGi3fRbSh-m1r3PAAq_kU2A-7oCTGY-cjZgivbrYDABqp6A"
    },
    {
        id: 5,
        name: "Hand Sanitizer 500ml",
        description: "Pembersih tangan antibakteri",
        category: "Kesehatan",
        price: 35000,
        originalPrice: 40000,
        discount: 13,
        rating: 4.8,
        sold: 2100,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCBm9Qkj5uBUrg2qGo2301tc0rPI2FE6AB5Kc3ztMd-vT7BbX6kB_mPyMNxwNVUr0CEnp99JiypYHh3qEy6lkHMRm3I4PMJkhCceIty-ettBG9lZR88RfApXysjilDhmW-CDFtOgS6CjJPJO6htmeTzg7GUq9-ahTzv1FBhhn_HUwDTc9yCo-9dRMezszDxku1Usyd64IajX9xrhDnnHPvabXK0_5yVYZ6p35GPW6EGvTwqKf4fHMBylWOEgrQ2TSNRTA9TJj1rClg"
    },
    {
        id: 6,
        name: "Masker Medis 50pcs",
        description: "Masker 3 ply untuk kesehatan",
        category: "Kesehatan",
        price: 55000,
        originalPrice: 75000,
        discount: 27,
        rating: 4.9,
        sold: 5600,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBxicDCbR93mGg7ZeSLEDV5I0E3nbc3-qQOBiB_m54Q4NIgrqv-sj1o1kvWoKCYIChR1Sf8P2guvqY733o_AKZ7l561myqf7ML06-Fo-Kba2eGkt7WBqHPQ8fVV0kStu9FK4Rt3aRrbLOdc3YvBq_GHPLbr1UPW-wVHCeM-U08_MKHSZDXBysuDeOny8i8xLdfT1nNpQeChcWrmfwpMqfAeCN4_eU_Lub1rSYiAUPmGqTd8gLSfWpZt5YI6NV5-YxojrBVZwrgEb6c"
    }
];

const categories = ["Semua", "Obat Bebas", "Obat Resep", "Vitamin", "Herbal", "Kesehatan"];

const Pharmacy = () => {
    const navigate = useNavigate();
    const { addToCart, itemCount } = useCart();
    const [selectedCategory, setSelectedCategory] = useState("Semua");
    const [searchQuery, setSearchQuery] = useState("");

    // Fetch products from API with fallback to mock data
    const { data: apiProducts, isLoading } = useProducts({
        category: selectedCategory !== "Semua" ? selectedCategory : undefined,
        search: searchQuery || undefined,
    });

    // Use API data if available, otherwise use mock data
    const allProducts = apiProducts?.length > 0 ? apiProducts : mockProducts;

    // Filter products based on category and search (for mock data fallback)
    const filteredProducts = allProducts.filter((product) => {
        const matchesCategory = selectedCategory === "Semua" || product.category === selectedCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.description?.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans text-[#0d141b] dark:text-white transition-colors">
            <Header />

            <main className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
                {/* Breadcrumb */}
                <div className="mb-8 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <Link to="/" className="hover:text-primary">Beranda</Link>
                    <Icon name="chevron_right" size={16} />
                    <span className="text-primary font-medium">Toko Sehat</span>
                </div>

                {/* Page Header */}
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-[#0d141b] dark:text-white sm:text-3xl">
                        Toko Sehat
                    </h1>
                    <p className="mt-2 text-slate-500 dark:text-slate-400">
                        Beli obat, vitamin, dan kebutuhan kesehatan dengan mudah
                    </p>
                </div>

                {/* Promo Banner */}
                <div className="mb-8 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 p-6 text-white relative overflow-hidden">
                    <div className="relative z-10">
                        <span className="text-xs font-bold bg-white/20 px-2 py-1 rounded-full">PROMO SPESIAL</span>
                        <h2 className="text-2xl font-bold mt-3 mb-2">Diskon 20% untuk Vitamin</h2>
                        <p className="text-emerald-100 mb-4">Gunakan kode SEHAT20 saat checkout</p>
                        <button className="rounded-full bg-white text-emerald-600 px-6 py-2 text-sm font-bold hover:bg-emerald-50 transition-colors">
                            Belanja Sekarang
                        </button>
                    </div>
                    <div className="absolute -right-10 -bottom-10 size-48 rounded-full bg-white/10"></div>
                    <div className="absolute right-20 top-4 size-24 rounded-full bg-white/10"></div>
                </div>

                {/* Search and Filter */}
                <div className="mb-6 flex gap-4">
                    <div className="relative flex-1">
                        <input
                            type="text"
                            placeholder="Cari obat, vitamin..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full h-12 rounded-xl bg-white dark:bg-[#1a2634] px-4 pl-12 text-sm outline-none border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-primary/20 dark:text-white"
                        />
                        <Icon name="search" className="absolute left-4 top-3.5 text-slate-400" size={20} />
                    </div>
                    <button className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1a2634] px-4 font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800">
                        <Icon name="filter_list" size={20} />
                        <span className="hidden sm:inline">Filter</span>
                    </button>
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

                {/* Products Grid */}
                <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {filteredProducts.map((product) => (
                        <div
                            key={product.id}
                            className="group rounded-xl bg-white dark:bg-[#1a2634] overflow-hidden shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md hover:border-primary/50 transition-all"
                        >
                            <div className="h-40 bg-slate-100 dark:bg-slate-700 relative overflow-hidden">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                                {product.discount > 0 && (
                                    <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                                        -{product.discount}%
                                    </span>
                                )}
                            </div>
                            <div className="p-3">
                                <span className="text-xs text-primary font-medium">{product.category}</span>
                                <h3 className="font-bold text-[#0d141b] dark:text-white text-sm line-clamp-1 mt-1">
                                    {product.name}
                                </h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                                    {product.description}
                                </p>
                                <div className="mt-2">
                                    <span className="font-bold text-primary">
                                        Rp {product.price.toLocaleString('id-ID')}
                                    </span>
                                    {product.originalPrice && (
                                        <span className="ml-2 text-xs text-slate-400 line-through">
                                            Rp {product.originalPrice.toLocaleString('id-ID')}
                                        </span>
                                    )}
                                </div>
                                <div className="flex items-center justify-between mt-2 text-xs text-slate-400">
                                    <div className="flex items-center gap-1">
                                        <Icon name="star" size={12} filled className="text-amber-500" />
                                        <span>{product.rating}</span>
                                    </div>
                                    <span>Terjual {product.sold}</span>
                                </div>
                                <button
                                    onClick={() => addToCart(product)}
                                    className="mt-3 w-full rounded-lg bg-primary py-2 text-sm font-bold text-white hover:bg-primary-dark transition-colors"
                                >
                                    + Keranjang
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Load More */}
                <div className="mt-12 flex justify-center">
                    <button className="rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#1a2634] px-6 py-2 text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                        Muat Lebih Banyak
                    </button>
                </div>
            </main>

            {/* Floating Cart Button */}
            {itemCount > 0 && (
                <button
                    onClick={() => navigate('/cart')}
                    className="fixed bottom-6 right-6 z-40 flex items-center gap-3 bg-primary text-white px-6 py-4 rounded-2xl shadow-2xl shadow-blue-500/40 hover:bg-primary-dark transition-all"
                >
                    <div className="relative">
                        <Icon name="shopping_cart" size={24} />
                        <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-xs font-bold rounded-full flex items-center justify-center">
                            {itemCount}
                        </span>
                    </div>
                    <span className="font-bold">Lihat Keranjang</span>
                </button>
            )}

            <Footer />
        </div>
    );
};

export default Pharmacy;
