const features = [
    {
        icon: 'stethoscope',
        title: 'Dokter Terpercaya',
        description: 'Konsultasi langsung dengan dokter umum dan spesialis yang memiliki lisensi resmi.'
    },
    {
        icon: 'pill',
        title: 'Obat Asli',
        description: 'Jaminan 100% obat asli dari apotek rekanan dan pengiriman instan ke lokasi Anda.'
    },
    {
        icon: 'schedule',
        title: 'Layanan 24/7',
        description: 'Siap melayani kebutuhan konsultasi kesehatan darurat Anda kapan saja, di mana saja.'
    }
]

function FeatureCard({ icon, title, description }) {
    return (
        <div className="flex flex-col gap-4 rounded-xl border border-[#cfdbe7] dark:border-slate-800 bg-background-light dark:bg-slate-800/50 p-6 hover:shadow-md transition-shadow">
            <div className="size-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[32px]">{icon}</span>
            </div>
            <div className="flex flex-col gap-2">
                <h2 className="text-[#0d141b] dark:text-white text-lg font-bold leading-tight">{title}</h2>
                <p className="text-[#4c739a] dark:text-slate-400 text-sm font-normal leading-relaxed">{description}</p>
            </div>
        </div>
    )
}

function Features() {
    return (
        <div className="flex justify-center py-10 bg-white dark:bg-slate-900/50">
            <div className="flex flex-col w-full max-w-[1200px] px-4 md:px-10 lg:px-40">
                <div className="flex flex-col gap-10 py-10">
                    <div className="flex flex-col gap-4 text-center items-center">
                        <h1 className="text-[#0d141b] dark:text-white tracking-tight text-3xl font-bold leading-tight max-w-[720px]">
                            Kenapa Memilih Kami?
                        </h1>
                        <p className="text-[#4c739a] dark:text-slate-400 text-base font-normal leading-normal max-w-[720px]">
                            Layanan kesehatan terintegrasi untuk kenyamanan Anda dan keluarga.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {features.map((feature, index) => (
                            <FeatureCard key={index} {...feature} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Features
