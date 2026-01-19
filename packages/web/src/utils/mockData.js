
export const mockHospitals = [
    {
        id: 1,
        name: "RS Budi Agung",
        type: "Rumah Sakit Umum",
        location: "Juwana",
        distance: "2.5 km",
        rating: 4.8,
        reviews: 320,
        facilities: ["IGD 24 Jam", "ICU", "Lab", "Radiologi"],
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCBm9Qkj5uBUrg2qGo2301tc0rPI2FE6AB5Kc3ztMd-vT7BbX6kB_mPyMNxwNVUr0CEnp99JiypYHh3qEy6lkHMRm3I4PMJkhCceIty-ettBG9lZR88RfApXysjilDhmW-CDFtOgS6CjJPJO6htmeTzg7GUq9-ahTzv1FBhhn_HUwDTc9yCo-9dRMezszDxku1Usyd64IajX9xrhDnnHPvabXK0_5yVYZ6p35GPW6EGvTwqKf4fHMBylWOEgrQ2TSNRTA9TJj1rClg"
    },
    {
        id: 2,
        name: "RS Keluarga Sehat",
        type: "Rumah Sakit Khusus",
        location: "Pati",
        distance: "4.1 km",
        rating: 4.9,
        reviews: 450,
        facilities: ["NICU", "Persalinan", "Klinik Anak", "Laktasi"],
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBxicDCbR93mGg7ZeSLEDV5I0E3nbc3-qQOBiB_m54Q4NIgrqv-sj1o1kvWoKCYIChR1Sf8P2guvqY733o_AKZ7l561myqf7ML06-Fo-Kba2eGkt7WBqHPQ8fVV0kStu9FK4Rt3aRrbLOdc3YvBq_GHPLbr1UPW-wVHCeM-U08_MKHSZDXBysuDeOny8i8xLdfT1nNpQeChcWrmfwpMqfAeCN4_eU_Lub1rSYiAUPmGqTd8gLSfWpZt5YI6NV5-YxojrBVZwrgEb6c"
    },
    {
        id: 3,
        name: "Klinik Sehat Bahagia",
        type: "Klinik Pratama",
        location: "Jakarta Pusat",
        distance: "1.2 km",
        rating: 4.7,
        reviews: 180,
        facilities: ["Dokter Umum", "Gigi", "Vaksin"],
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAni4EirbEnjXAZc0ErRsGQO4PbmQ7mP4_T0CBv8pDlFE3Gam2n9YPZA7kr_jfKx6zUSlRdxQ_WL4PasC9AJSPZHKD1NRvCPTuQOHyK_bXhIFjMaTiPd72Sef-h4EtwjFgX7dseMQY9f7AmDVKPP7F1Smt7_L5B290IxPrh-DlRlL49DQ2mm1w34NdhUOEPBPUJmHPQNkr94gDuVod4oUF_bV16zj0s2MQtQE3Z8G9ETBaWluB0v-ThUVtnUOD4jtU_Gx39fMYJKhc"
    },
    {
        id: 4,
        name: "RS Pusat Jantung",
        type: "Rumah Sakit Khusus",
        location: "Jakarta Barat",
        distance: "6.8 km",
        rating: 4.9,
        reviews: 520,
        facilities: ["Cathlab", "ICU Jantung", "Rehabilitasi"],
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBilSaZcjE6hBxiPwqUz623amkWI4UtJWRIxcUvO1VNK7cdBF5wsjaAcLWibDpRqUu7Ef9OUPepyl0Ydx9WkQbIk3AIOiE8xOUrKj2-QAYQJ6U1A4WLpZVV4gKUssARxZktY2ZlKdp4_Ey5XIhuWjJ9HkP6jYC4gbsfPDB8StNMIoYylKTqFeegJwHfzvBmqFFUyqDsMK187EhTgVJCdUxPx_C6v9wzCGi3fRbSh-m1r3PAAq_kU2A-7oCTGY-cjZgivbrYDABqp6A"
    }
];

export const mockDoctors = [
    {
        id: 1,
        name: "dr. Andi Wijaya",
        specialty: "Dokter Umum",
        rating: 4.9,
        reviews: 120,
        distance: "2km",
        price: 35000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAV-SVI3TZVTBuSdLIdvytDcHczrkVLAsJuPI7F-A8PapaY3NBDOKVbX1POgX5U-TkcJJlrdgnVcTg8bbsSL-iQFcQSHanNPZxo99u-eNjRZqBnRhKgofHnyAeUttU0wWm5reeANg2ojOfjisG04-XnCivPuhynBTCE2aKTiBMJn5VRqY_mY-9e8RIPAeHd2BILhHU5jq-QW0q1UgiLc-hF78UN2-RyqtZzPv0CHUZ_vCDkEq7kT18VDLLgsdFvctIKSJ0Aao54zkE",
        isOnline: true,
        hospital: "RS Budi Agung",
        hospitalId: 1,
        about: "dr. Andi Wijaya adalah seorang Dokter Umum yang berdedikasi dengan pengalaman lebih dari 10 tahun. Beliau lulus dari Universitas Indonesia dan telah melayani ribuan pasien dengan berbagai keluhan kesehatan umum.",
        experience: "10 Tahun",
        patients: "5000+",
        alumni: "Universitas Indonesia",
        str: "1234567890",
        schedule: [
            { day: "Senin", times: ["09:00 - 12:00", "13:00 - 16:00"] },
            { day: "Selasa", times: ["09:00 - 12:00", "13:00 - 16:00"] },
            { day: "Rabu", times: ["13:00 - 16:00", "19:00 - 21:00"] },
            { day: "Kamis", times: ["09:00 - 12:00"] },
            { day: "Jumat", times: ["09:00 - 11:30", "13:30 - 17:00"] }
        ],
        reviewList: [
            { id: 1, user: "Budi Santoso", rating: 5, date: "2 Hari yang lalu", comment: "Dokter sangat ramah dan penjelasannya mudah dimengerti." },
            { id: 2, user: "Siti Aminah", rating: 4, date: "1 Minggu yang lalu", comment: "Pelayanan baik, tapi antrian agak panjang." },
            { id: 3, user: "Rina Wati", rating: 5, date: "2 Minggu yang lalu", comment: "Sangat membantu, terima kasih dok!" }
        ]
    },
    {
        id: 2,
        name: "dr. Siti Rahma",
        specialty: "Spesialis Anak",
        rating: 4.8,
        reviews: 85,
        distance: "3.5km",
        price: 75000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBxicDCbR93mGg7ZeSLEDV5I0E3nbc3-qQOBiB_m54Q4NIgrqv-sj1o1kvWoKCYIChR1Sf8P2guvqY733o_AKZ7l561myqf7ML06-Fo-Kba2eGkt7WBqHPQ8fVV0kStu9FK4Rt3aRrbLOdc3YvBq_GHPLbr1UPW-wVHCeM-U08_MKHSZDXBysuDeOny8i8xLdfT1nNpQeChcWrmfwpMqfAeCN4_eU_Lub1rSYiAUPmGqTd8gLSfWpZt5YI6NV5-YxojrBVZwrgEb6c",
        isOnline: true,
        hospital: "RS Keluarga Sehat",
        hospitalId: 2
    },
    {
        id: 3,
        name: "dr. Budi Santoso",
        specialty: "Dokter Gigi",
        rating: 5.0,
        reviews: 42,
        distance: "1.2km",
        price: 60000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAni4EirbEnjXAZc0ErRsGQO4PbmQ7mP4_T0CBv8pDlFE3Gam2n9YPZA7kr_jfKx6zUSlRdxQ_WL4PasC9AJSPZHKD1NRvCPTuQOHyK_bXhIFjMaTiPd72Sef-h4EtwjFgX7dseMQY9f7AmDVKPP7F1Smt7_L5B290IxPrh-DlRlL49DQ2mm1w34NdhUOEPBPUJmHPQNkr94gDuVod4oUF_bV16zj0s2MQtQE3Z8G9ETBaWluB0v-ThUVtnUOD4jtU_Gx39fMYJKhc",
        isOnline: true,
        hospital: "Klinik Sehat Bahagia",
        hospitalId: 3
    },
    {
        id: 4,
        name: "dr. Ratna Dewi",
        specialty: "Spesialis Kulit",
        rating: 4.7,
        reviews: 210,
        distance: "4km",
        price: 90000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBilSaZcjE6hBxiPwqUz623amkWI4UtJWRIxcUvO1VNK7cdBF5wsjaAcLWibDpRqUu7Ef9OUPepyl0Ydx9WkQbIk3AIOiE8xOUrKj2-QAYQJ6U1A4WLpZVV4gKUssARxZktY2ZlKdp4_Ey5XIhuWjJ9HkP6jYC4gbsfPDB8StNMIoYylKTqFeegJwHfzvBmqFFUyqDsMK187EhTgVJCdUxPx_C6v9wzCGi3fRbSh-m1r3PAAq_kU2A-7oCTGY-cjZgivbrYDABqp6A",
        isOnline: true,
        hospital: "RS Budi Agung",
        hospitalId: 1
    },
    {
        id: 5,
        name: "dr. Eko Prasetyo",
        specialty: "Penyakit Dalam",
        rating: 4.8,
        reviews: 150,
        distance: "5.2km",
        price: 120000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAV-SVI3TZVTBuSdLIdvytDcHczrkVLAsJuPI7F-A8PapaY3NBDOKVbX1POgX5U-TkcJJlrdgnVcTg8bbsSL-iQFcQSHanNPZxo99u-eNjRZqBnRhKgofHnyAeUttU0wWm5reeANg2ojOfjisG04-XnCivPuhynBTCE2aKTiBMJn5VRqY_mY-9e8RIPAeHd2BILhHU5jq-QW0q1UgiLc-hF78UN2-RyqtZzPv0CHUZ_vCDkEq7kT18VDLLgsdFvctIKSJ0Aao54zkE",
        isOnline: false,
        hospital: "RS Pusat Jantung",
        hospitalId: 4
    },
    {
        id: 6,
        name: "dr. Maya Indah",
        specialty: "Spesialis Kandungan",
        rating: 4.9,
        reviews: 300,
        distance: "1.8km",
        price: 150000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBxicDCbR93mGg7ZeSLEDV5I0E3nbc3-qQOBiB_m54Q4NIgrqv-sj1o1kvWoKCYIChR1Sf8P2guvqY733o_AKZ7l561myqf7ML06-Fo-Kba2eGkt7WBqHPQ8fVV0kStu9FK4Rt3aRrbLOdc3YvBq_GHPLbr1UPW-wVHCeM-U08_MKHSZDXBysuDeOny8i8xLdfT1nNpQeChcWrmfwpMqfAeCN4_eU_Lub1rSYiAUPmGqTd8gLSfWpZt5YI6NV5-YxojrBVZwrgEb6c",
        isOnline: true,
        hospital: "RS Keluarga Sehat",
        hospitalId: 2
    },
    {
        id: 7,
        name: "dr. Hendra Gunawan",
        specialty: "Spesialis THT",
        rating: 4.6,
        reviews: 90,
        distance: "6km",
        price: 85000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAni4EirbEnjXAZc0ErRsGQO4PbmQ7mP4_T0CBv8pDlFE3Gam2n9YPZA7kr_jfKx6zUSlRdxQ_WL4PasC9AJSPZHKD1NRvCPTuQOHyK_bXhIFjMaTiPd72Sef-h4EtwjFgX7dseMQY9f7AmDVKPP7F1Smt7_L5B290IxPrh-DlRlL49DQ2mm1w34NdhUOEPBPUJmHPQNkr94gDuVod4oUF_bV16zj0s2MQtQE3Z8G9ETBaWluB0v-ThUVtnUOD4jtU_Gx39fMYJKhc",
        isOnline: true,
        hospital: "Klinik Sehat Bahagia",
        hospitalId: 3
    },
    {
        id: 8,
        name: "dr. Lisa Kusuma",
        specialty: "Dokter Mata",
        rating: 4.8,
        reviews: 200,
        distance: "3km",
        price: 95000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBilSaZcjE6hBxiPwqUz623amkWI4UtJWRIxcUvO1VNK7cdBF5wsjaAcLWibDpRqUu7Ef9OUPepyl0Ydx9WkQbIk3AIOiE8xOUrKj2-QAYQJ6U1A4WLpZVV4gKUssARxZktY2ZlKdp4_Ey5XIhuWjJ9HkP6jYC4gbsfPDB8StNMIoYylKTqFeegJwHfzvBmqFFUyqDsMK187EhTgVJCdUxPx_C6v9wzCGi3fRbSh-m1r3PAAq_kU2A-7oCTGY-cjZgivbrYDABqp6A",
        isOnline: true,
        hospital: "RS Budi Agung",
        hospitalId: 1
    },
    {
        id: 9,
        name: "dr. Ahmad Fauzi",
        specialty: "Spesialis Saraf",
        rating: 4.9,
        reviews: 180,
        distance: "7.5km",
        price: 130000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAV-SVI3TZVTBuSdLIdvytDcHczrkVLAsJuPI7F-A8PapaY3NBDOKVbX1POgX5U-TkcJJlrdgnVcTg8bbsSL-iQFcQSHanNPZxo99u-eNjRZqBnRhKgofHnyAeUttU0wWm5reeANg2ojOfjisG04-XnCivPuhynBTCE2aKTiBMJn5VRqY_mY-9e8RIPAeHd2BILhHU5jq-QW0q1UgiLc-hF78UN2-RyqtZzPv0CHUZ_vCDkEq7kT18VDLLgsdFvctIKSJ0Aao54zkE",
        isOnline: false,
        hospital: "RS Pusat Jantung",
        hospitalId: 4
    }
];

export const mockTransactions = [
    { id: 1, title: "Top Up Saldo", date: "12 Okt 2023", amount: 500000, type: "credit", status: "Berhasil" },
    { id: 2, title: "Konsultasi dr. Andi", date: "10 Okt 2023", amount: -35000, type: "debit", status: "Berhasil" },
    { id: 3, title: "Beli Obat", date: "09 Okt 2023", amount: -120000, type: "debit", status: "Berhasil" },
    { id: 4, title: "Refund Konsultasi", date: "05 Okt 2023", amount: 35000, type: "credit", status: "Berhasil" },
    { id: 5, title: "Top Up Saldo", date: "01 Okt 2023", amount: 200000, type: "credit", status: "Berhasil" }
];

export const mockChatHistory = [
    { id: 1, sender: "system", message: "Konsultasi dimulai. Harap sopan dan jelas.", time: "10:00" },
    { id: 2, sender: "doctor", message: "Halo, selamat pagi. Ada yang bisa saya bantu?", time: "10:01", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAV-SVI3TZVTBuSdLIdvytDcHczrkVLAsJuPI7F-A8PapaY3NBDOKVbX1POgX5U-TkcJJlrdgnVcTg8bbsSL-iQFcQSHanNPZxo99u-eNjRZqBnRhKgofHnyAeUttU0wWm5reeANg2ojOfjisG04-XnCivPuhynBTCE2aKTiBMJn5VRqY_mY-9e8RIPAeHd2BILhHU5jq-QW0q1UgiLc-hF78UN2-RyqtZzPv0CHUZ_vCDkEq7kT18VDLLgsdFvctIKSJ0Aao54zkE" },
    { id: 3, sender: "patient", message: "Pagi dok, saya merasa demam sejak kemarin malam.", time: "10:02" },
    { id: 4, sender: "doctor", message: "Apakah ada gejala lain seperti batuk atau pilek?", time: "10:03", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAV-SVI3TZVTBuSdLIdvytDcHczrkVLAsJuPI7F-A8PapaY3NBDOKVbX1POgX5U-TkcJJlrdgnVcTg8bbsSL-iQFcQSHanNPZxo99u-eNjRZqBnRhKgofHnyAeUttU0wWm5reeANg2ojOfjisG04-XnCivPuhynBTCE2aKTiBMJn5VRqY_mY-9e8RIPAeHd2BILhHU5jq-QW0q1UgiLc-hF78UN2-RyqtZzPv0CHUZ_vCDkEq7kT18VDLLgsdFvctIKSJ0Aao54zkE" },
    { id: 5, sender: "patient", message: "Ada sedikit batuk kering dok, tapi tidak pilek.", time: "10:04" },
    { id: 6, sender: "doctor", message: "Baik, coba saya cek dulu ya. Mohon tunggu sebentar.", time: "10:05", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAV-SVI3TZVTBuSdLIdvytDcHczrkVLAsJuPI7F-A8PapaY3NBDOKVbX1POgX5U-TkcJJlrdgnVcTg8bbsSL-iQFcQSHanNPZxo99u-eNjRZqBnRhKgofHnyAeUttU0wWm5reeANg2ojOfjisG04-XnCivPuhynBTCE2aKTiBMJn5VRqY_mY-9e8RIPAeHd2BILhHU5jq-QW0q1UgiLc-hF78UN2-RyqtZzPv0CHUZ_vCDkEq7kT18VDLLgsdFvctIKSJ0Aao54zkE" },
];

export const mockServices = [
    {
        id: 1,
        title: "Buat Janji",
        subtitle: "Temu dokter di RS",
        icon: "calendar_month",
        color: "text-primary",
        bg: "bg-blue-50 dark:bg-blue-900/20",
        hoverBg: "group-hover:bg-primary",
        hoverText: "group-hover:text-white",
        href: "/search"
    },
    {
        id: 2,
        title: "Toko Sehat",
        subtitle: "Beli obat & vitamin",
        icon: "local_pharmacy",
        color: "text-emerald-600",
        bg: "bg-emerald-50 dark:bg-emerald-900/20",
        hoverBg: "group-hover:bg-emerald-600",
        hoverText: "group-hover:text-white",
        href: "/pharmacy"
    },
    {
        id: 3,
        title: "Lab & Tes",
        subtitle: "Cek lab dari rumah",
        icon: "science",
        color: "text-purple-600",
        bg: "bg-purple-50 dark:bg-purple-900/20",
        hoverBg: "group-hover:bg-purple-600",
        hoverText: "group-hover:text-white",
        href: "/lab"
    },
    {
        id: 4,
        title: "Artikel",
        subtitle: "Baca info kesehatan",
        icon: "article",
        color: "text-amber-600",
        bg: "bg-amber-50 dark:bg-amber-900/20",
        hoverBg: "group-hover:bg-amber-600",
        hoverText: "group-hover:text-white",
        href: "/articles"
    }
];

export const mockArticles = [
    {
        id: 1,
        category: "Hidup Sehat",
        title: "Tips Menjaga Kesehatan Jantung di Usia Muda",
        snippet: "Penyakit jantung tidak hanya menyerang orang tua. Pelajari cara mencegahnya sejak dini dengan pola hidup sehat...",
        image: null,
        date: "5 Jan 2026"
    },
    {
        id: 2,
        category: "Nutrisi",
        title: "Makanan Super untuk Meningkatkan Imunitas Tubuh",
        snippet: "Temukan berbagai makanan yang kaya antioksidan dan vitamin untuk memperkuat sistem kekebalan tubuh Anda...",
        image: null,
        date: "4 Jan 2026"
    },
    {
        id: 3,
        category: "Mental Health",
        title: "Mengatasi Stres dengan Teknik Mindfulness",
        snippet: "Stres dapat mempengaruhi kesehatan fisik dan mental. Pelajari teknik mindfulness untuk mengelola stres sehari-hari...",
        image: null,
        date: "3 Jan 2026"
    }
];
