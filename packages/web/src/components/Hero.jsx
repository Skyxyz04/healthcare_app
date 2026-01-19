function Hero() {
    return (
        <div className="flex flex-1 justify-center py-5 md:py-10">
            <div className="flex flex-col w-full max-w-[1200px] px-4 md:px-10 lg:px-40">
                <div className="@container">
                    <div className="flex flex-col-reverse gap-8 py-10 @[864px]:flex-row @[864px]:items-center">
                        {/* Text Content */}
                        <div className="flex flex-col gap-6 flex-1 @[864px]:pr-10">
                            <div className="flex flex-col gap-4 text-left">
                                <h1 className="text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl dark:text-white text-[#0d141b]">
                                    Kesehatan dalam Genggaman
                                </h1>
                                <h2 className="text-base font-normal leading-relaxed text-[#4c739a] dark:text-slate-400 @[480px]:text-lg">
                                    Konsultasi dokter, beli obat, dan atur janji temu dengan mudah dan cepat. Dapatkan layanan kesehatan terpercaya langsung dari smartphone Anda.
                                </h2>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <button className="flex min-w-[140px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary hover:bg-blue-600 text-white text-base font-bold leading-normal tracking-[0.015em] shadow-lg shadow-blue-500/20 transition-all">
                                    <span className="truncate">Mulai Sekarang</span>
                                </button>
                                <button className="flex min-w-[140px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary/10 hover:bg-primary/20 text-primary dark:bg-white/10 dark:text-white dark:hover:bg-white/20 text-base font-bold leading-normal tracking-[0.015em] transition-all">
                                    <span className="truncate">Pelajari Lebih Lanjut</span>
                                </button>
                            </div>
                            <div className="mt-4 flex items-center gap-2 text-sm text-[#4c739a] dark:text-slate-500">
                                <span className="material-symbols-outlined text-primary text-[20px]">verified_user</span>
                                <span>Terpercaya oleh 10,000+ Pengguna</span>
                            </div>
                        </div>
                        {/* Hero Image */}
                        <div
                            className="w-full flex-1 aspect-video md:aspect-auto md:h-[500px] rounded-2xl overflow-hidden bg-cover bg-center shadow-2xl relative"
                            style={{
                                backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBZOyF6hIKYsj8KYr6bSyv9bQhfwsAT3IiK5NsMls4G_8uV-qGCI8KG8ETyVWBESPEsfvUiqucZEY_EIS0TUiQ5JO3AQpEBDrNCkuVm6wCFiuqjWpol26-XqRTeUFojFwb7x_Yk79AHdg2L3OrJHKypgg_H6zdW_PFKe3xvXvSpmdYFHIwh_9hxnobw3_OxdRfqxX-gU8bQ33ISCe6vnf9kbVK0ub81j-BFKBEBtkzvxZr43Fa5H20C1rQflN3r7OkavdQ1nltDCn4")'
                            }}
                        >
                            {/* Overlay gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Hero
