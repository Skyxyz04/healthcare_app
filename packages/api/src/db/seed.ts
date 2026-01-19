/**
 * Database Seed Script
 * Populates the database with sample data for development
 * Users use UUID (auto-generated), other tables use simple IDs
 */
import { db, client } from "./index.js";
import bcrypt from "bcrypt";
import {
    users,
    userAllergies,
    accounts,
    hospitals,
    doctors,
    doctorSchedules,
    articles,
    medicines,
    pharmacies,
    labTests,
    notifications,
    medicineOrders,
    medicineOrderItems,
    consultations,
    prescriptions,
    prescriptionItems,
    appointments,
    transactions,
    userWallets,
    medicineReminders,
    controlSchedules,
    paymentMethods,
} from "./schema/index.js";

// Fixed UUIDs for sample users (so we can reference them)
const USER_IDS = {
    evan: "11111111-1111-1111-1111-111111111111",
    budi: "22222222-2222-2222-2222-222222222222",
    siti: "33333333-3333-3333-3333-333333333333",
    rina: "44444444-4444-4444-4444-444444444444",
    ahmad: "55555555-5555-5555-5555-555555555555",
};

// ============================================
// Seed Data
// ============================================

const seedUsers = [
    { id: USER_IDS.evan, email: "evan@anugerah.com", name: "Evan Darmawan", phone: "081234567890", emailVerified: true, gender: "Laki-laki", bloodType: "O", birthDate: "1995-05-15" },
    { id: USER_IDS.budi, email: "budi@email.com", name: "Budi Santoso", phone: "081234567891", emailVerified: true, gender: "Laki-laki", bloodType: "A", birthDate: "1985-05-20" },
    { id: USER_IDS.siti, email: "siti@email.com", name: "Siti Aminah", phone: "081234567892", emailVerified: true, gender: "Perempuan", bloodType: "B", birthDate: "1992-08-10" },
    { id: USER_IDS.rina, email: "rina@email.com", name: "Rina Wati", phone: "081234567893", emailVerified: true, gender: "Perempuan", bloodType: "AB", birthDate: "1988-12-25" },
    { id: USER_IDS.ahmad, email: "ahmad@email.com", name: "Ahmad Fauzi", phone: "081234567894", emailVerified: true, gender: "Laki-laki", bloodType: "O", birthDate: "1995-03-08" },
];

const seedHospitals = [
    { id: "HSP001", name: "Klinik Anugerah Sehat", city: "Juwana", address: "Jl. Raya Juwana No. 123", phone: "024-1234567", rating: "5.0", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCBm9Qkj5uBUrg2qGo2301tc0rPI2FE6AB5Kc3ztMd-vT7BbX6kB_mPyMNxwNVUr0CEnp99JiypYHh3qEy6lkHMRm3I4PMJkhCceIty-ettBG9lZR88RfApXysjilDhmW-CDFtOgS6CjJPJO6htmeTzg7GUq9-ahTzv1FBhhn_HUwDTc9yCo-9dRMezszDxku1Usyd64IajX9xrhDnnHPvabXK0_5yVYZ6p35GPW6EGvTwqKf4fHMBylWOEgrQ2TSNRTA9TJj1rClg" },
    { id: "HSP002", name: "RS Budi Agung", city: "Pati", address: "Jl. Pati Raya No. 45", phone: "024-2345678", rating: "4.8", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBxicDCbR93mGg7ZeSLEDV5I0E3nbc3-qQOBiB_m54Q4NIgrqv-sj1o1kvWoKCYIChR1Sf8P2guvqY733o_AKZ7l561myqf7ML06-Fo-Kba2eGkt7WBqHPQ8fVV0kStu9FK4Rt3aRrbLOdc3YvBq_GHPLbr1UPW-wVHCeM-U08_MKHSZDXBysuDeOny8i8xLdfT1nNpQeChcWrmfwpMqfAeCN4_eU_Lub1rSYiAUPmGqTd8gLSfWpZt5YI6NV5-YxojrBVZwrgEb6c" },
    { id: "HSP003", name: "RS Keluarga Sehat", city: "Kudus", address: "Jl. Kudus No. 78", phone: "024-3456789", rating: "4.9", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAni4EirbEnjXAZc0ErRsGQO4PbmQ7mP4_T0CBv8pDlFE3Gam2n9YPZA7kr_jfKx6zUSlRdxQ_WL4PasC9AJSPZHKD1NRvCPTuQOHyK_bXhIFjMaTiPd72Sef-h4EtwjFgX7dseMQY9f7AmDVKPP7F1Smt7_L5B290IxPrh-DlRlL49DQ2mm1w34NdhUOEPBPUJmHPQNkr94gDuVod4oUF_bV16zj0s2MQtQE3Z8G9ETBaWluB0v-ThUVtnUOD4jtU_Gx39fMYJKhc" },
    { id: "HSP004", name: "RS Pusat Jantung", city: "Semarang", address: "Jl. Semarang No. 99", phone: "024-4567890", rating: "4.9", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBilSaZcjE6hBxiPwqUz623amkWI4UtJWRIxcUvO1VNK7cdBF5wsjaAcLWibDpRqUu7Ef9OUPepyl0Ydx9WkQbIk3AIOiE8xOUrKj2-QAYQJ6U1A4WLpZVV4gKUssARxZktY2ZlKdp4_Ey5XIhuWjJ9HkP6jYC4gbsfPDB8StNMIoYylKTqFeegJwHfzvBmqFFUyqDsMK187EhTgVJCdUxPx_C6v9wzCGi3fRbSh-m1r3PAAq_kU2A-7oCTGY-cjZgivbrYDABqp6A" },
];

const seedDoctors = [
    { id: "DOC001", name: "dr. Andi Wijaya, Sp.PD", specialization: "Spesialis Penyakit Dalam", hospitalId: "HSP001", experience: 12, rating: "4.9", reviewCount: 250, consultationFee: 150000, isAvailable: true, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBFq7GThTwAD2cI_B2MkfLfAE-CZ_5yC0THq8kIqgN7GXqh0hl-7bS_2C9IFKEW7WNlFtfn3pnPpFhMkQ0lLMo9mHb6L6CnuqxqcLxDMprIz_4G8A" },
    { id: "DOC002", name: "dr. Siti Rahma, Sp.A", specialization: "Spesialis Anak", hospitalId: "HSP001", experience: 8, rating: "4.8", reviewCount: 180, consultationFee: 175000, isAvailable: true, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCuiCgTFnKz8l1yxqnQ9WF_fAh_kx8cONCpzD8A_tRa-TnvMYOB9LoHVPRU2bxCmXd1CxPKVVxlwW8" },
    { id: "DOC003", name: "dr. Budi Hartono, Sp.JP", specialization: "Spesialis Jantung", hospitalId: "HSP004", experience: 15, rating: "4.9", reviewCount: 320, consultationFee: 250000, isAvailable: true, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD8XaK7I3kz7iCKxuQ8jLmZrB1J_8wLnOp2C3D4E5F6G7H8I9J0K1L2M3N4O5P6Q7R8S" },
    { id: "DOC004", name: "dr. Maya Putri, Sp.KK", specialization: "Spesialis Kulit", hospitalId: "HSP002", experience: 6, rating: "4.7", reviewCount: 145, consultationFee: 125000, isAvailable: true, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuE9YbL8J4lA8jDLyuR9kMnAsC2K_9xMoQr3C4E5F6G7H8I9J0K1L2M3N4O5P6Q7R8S" },
    { id: "DOC005", name: "dr. Rudi Pratama, Sp.OG", specialization: "Spesialis Kandungan", hospitalId: "HSP003", experience: 10, rating: "4.8", reviewCount: 200, consultationFee: 200000, isAvailable: true, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuF0ZcM9K5mB9kEMzuS0lNoAtD3L_0yNpRs4D5F6G7H8I9J0K1L2M3N4O5P6Q7R8S" },
    { id: "DOC006", name: "dr. Linda Sari, Sp.M", specialization: "Spesialis Mata", hospitalId: "HSP001", experience: 7, rating: "4.6", reviewCount: 110, consultationFee: 150000, isAvailable: true, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuG1AdN0L6nC0lFNAvT1mOpBuE4M_1zOqSt5E6G7H8I9J0K1L2M3N4O5P6Q7R8S" },
];

const seedDoctorSchedules = [
    { id: "DSC001", doctorId: "DOC001", dayOfWeek: 1, startTime: "08:00", endTime: "12:00" },
    { id: "DSC002", doctorId: "DOC001", dayOfWeek: 3, startTime: "14:00", endTime: "18:00" },
    { id: "DSC003", doctorId: "DOC001", dayOfWeek: 5, startTime: "08:00", endTime: "12:00" },
    { id: "DSC004", doctorId: "DOC002", dayOfWeek: 2, startTime: "09:00", endTime: "15:00" },
    { id: "DSC005", doctorId: "DOC002", dayOfWeek: 4, startTime: "09:00", endTime: "15:00" },
    { id: "DSC006", doctorId: "DOC003", dayOfWeek: 1, startTime: "10:00", endTime: "16:00" },
    { id: "DSC007", doctorId: "DOC003", dayOfWeek: 4, startTime: "10:00", endTime: "16:00" },
];

const seedPharmacies = [
    { id: "PHR001", name: "Apotek Anugerah Sehat", location: "Klinik Anugerah Sehat, Juwana", rating: "5.0", deliveryTime: "10-20 menit", isOpen: true, isInternal: true },
    { id: "PHR002", name: "Apotek Kimia Farma", location: "Jl. Raya Pati No. 45", rating: "4.8", deliveryTime: "15-30 menit", isOpen: true, isInternal: false },
    { id: "PHR003", name: "Apotek K-24", location: "Jl. Ahmad Yani No. 23", rating: "4.7", deliveryTime: "20-40 menit", isOpen: true, isInternal: false },
    { id: "PHR004", name: "Century Healthcare", location: "Mall Pati Lt. 1", rating: "4.9", deliveryTime: "25-45 menit", isOpen: true, isInternal: false },
];

const seedMedicines = [
    { id: "MED001", name: "Paracetamol 500mg", description: "Obat pereda nyeri dan demam", category: "Obat Bebas", price: 15000, originalPrice: 20000, discount: 25, rating: "4.8", soldCount: 1250, requiresPrescription: false, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBLQrmE9F4OKXBn0V0k9u3pZ5cQnXfCsGbH_T4KSYJ7RA-public" },
    { id: "MED002", name: "Vitamin C 500mg", description: "Suplemen vitamin C untuk daya tahan tubuh", category: "Vitamin", price: 45000, rating: "4.9", soldCount: 890, requiresPrescription: false, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuChB8OGTwA8D6cJ_C3NlfM" },
    { id: "MED003", name: "Amoxicillin 500mg", description: "Antibiotik untuk infeksi bakteri", category: "Obat Resep", price: 35000, rating: "4.7", soldCount: 450, requiresPrescription: true, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCAbPQHTyB9E7dK_D4OmgN" },
    { id: "MED004", name: "Obat Batuk Syrup", description: "Sirup pereda batuk dan tenggorokan", category: "Obat Bebas", price: 32000, originalPrice: 40000, discount: 20, rating: "4.6", soldCount: 670, requiresPrescription: false, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDbCRSIUzC0F8eL_E5PnhO" },
    { id: "MED005", name: "Antangin JRG", description: "Obat masuk angin herbal", category: "Herbal", price: 12000, rating: "4.5", soldCount: 2100, requiresPrescription: false, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuEcDSTJVAD1G9fM_F6QoiP" },
    { id: "MED006", name: "Multivitamin Dewasa", description: "Suplemen lengkap untuk kesehatan harian", category: "Vitamin", price: 85000, originalPrice: 100000, discount: 15, rating: "4.8", soldCount: 520, requiresPrescription: false, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuFdETUKWBE2H0gN_G7RpjQ" },
    { id: "MED007", name: "Ibuprofen 400mg", description: "Anti nyeri dan anti radang", category: "Obat Bebas", price: 18000, rating: "4.7", soldCount: 780, requiresPrescription: false, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuGeFUVLXCF3I1hO_H8SqkR" },
    { id: "MED008", name: "Cetirizine 10mg", description: "Obat anti alergi", category: "Obat Bebas", price: 25000, rating: "4.6", soldCount: 340, requiresPrescription: false, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuHfGVWMYDG4J2iP_I9TrlS" },
];

const seedLabTests = [
    { id: "LAB001", name: "Cek Darah Lengkap", description: "Pemeriksaan komponen darah lengkap", category: "Darah", price: 150000, originalPrice: 200000, duration: "24 jam", rating: "4.9", reviewCount: 320, isHomeService: true, isPopular: true },
    { id: "LAB002", name: "Tes Gula Darah", description: "Pemeriksaan kadar gula darah puasa", category: "Darah", price: 75000, duration: "4 jam", rating: "4.8", reviewCount: 250, isHomeService: true, isPopular: true },
    { id: "LAB003", name: "Tes Kolesterol", description: "Panel lengkap kolesterol", category: "Darah", price: 180000, duration: "24 jam", rating: "4.7", reviewCount: 180, isHomeService: true, isPopular: false },
    { id: "LAB004", name: "Urinalisis", description: "Pemeriksaan urin lengkap", category: "Urin", price: 50000, duration: "4 jam", rating: "4.6", reviewCount: 120, isHomeService: true, isPopular: false },
    { id: "LAB005", name: "Tes PCR Covid-19", description: "Tes PCR untuk deteksi virus Covid-19", category: "PCR", price: 275000, originalPrice: 350000, duration: "24-48 jam", rating: "4.9", reviewCount: 450, isHomeService: true, isPopular: true },
    { id: "LAB006", name: "Tes Fungsi Hati", description: "Panel pemeriksaan fungsi liver", category: "Darah", price: 250000, duration: "24 jam", rating: "4.8", reviewCount: 90, isHomeService: false, isPopular: false },
];

const seedArticles = [
    { id: "ART001", title: "Tips Menjaga Kesehatan Jantung di Usia Muda", summary: "Penyakit jantung tidak hanya menyerang orang tua. Pelajari cara mencegahnya sejak dini...", content: "Penyakit jantung tidak hanya menyerang orang tua...", category: "Hidup Sehat", author: "dr. Budi Hartono" },
    { id: "ART002", title: "Makanan Super untuk Meningkatkan Imunitas", summary: "Temukan berbagai makanan kaya antioksidan untuk memperkuat kekebalan tubuh...", content: "Sistem imun yang kuat adalah kunci...", category: "Nutrisi", author: "dr. Siti Rahma" },
    { id: "ART003", title: "Mengatasi Stres dengan Teknik Mindfulness", summary: "Stres dapat mempengaruhi kesehatan fisik dan mental. Pelajari teknik mindfulness...", content: "Mindfulness adalah praktik meditasi...", category: "Mental Health", author: "dr. Andi Wijaya" },
    { id: "ART004", title: "Pentingnya Vaksinasi untuk Anak", summary: "Vaksinasi adalah langkah penting untuk melindungi anak dari penyakit berbahaya...", content: "Vaksinasi membantu tubuh anak...", category: "Anak & Keluarga", author: "dr. Siti Rahma" },
];

const seedConsultations = [
    { id: "CNS001", userId: USER_IDS.evan, doctorId: "DOC001", status: "completed", diagnosis: "ISPA Ringan", notes: "Istirahat cukup, minum air putih", startTime: new Date("2026-01-08T10:00:00"), endTime: new Date("2026-01-08T10:30:00") },
    { id: "CNS002", userId: USER_IDS.evan, doctorId: "DOC002", status: "completed", diagnosis: "Flu Musiman", notes: "Konsumsi vitamin C", startTime: new Date("2026-01-05T14:00:00"), endTime: new Date("2026-01-05T14:25:00") },
];

const seedPrescriptions = [
    { id: "RX001", consultationId: "CNS001", expiresAt: new Date("2026-01-11T10:00:00"), status: "active" },
];

const seedPrescriptionItems = [
    { id: "RXI001", prescriptionId: "RX001", medicineId: "MED001", dosage: "3x1 sesudah makan", quantity: "1 Strip (10 tablet)", price: 15000 },
    { id: "RXI002", prescriptionId: "RX001", medicineId: "MED002", dosage: "1x1 sesudah makan", quantity: "1 Botol (30 tablet)", price: 45000 },
    { id: "RXI003", prescriptionId: "RX001", medicineId: "MED004", dosage: "3x1 sendok takar", quantity: "1 Botol (60ml)", price: 32000 },
];

const seedMedicineOrders = [
    { id: "ORD001", userId: USER_IDS.evan, pharmacyId: "PHR001", subtotal: 60000, deliveryFee: 10000, serviceFee: 2000, total: 72000, status: "delivered", paymentMethod: "wallet" },
    { id: "ORD002", userId: USER_IDS.evan, pharmacyId: "PHR002", prescriptionId: "RX001", subtotal: 92000, deliveryFee: 15000, serviceFee: 2000, total: 109000, status: "delivered", paymentMethod: "wallet" },
    { id: "ORD003", userId: USER_IDS.evan, pharmacyId: "PHR001", subtotal: 85000, deliveryFee: 10000, serviceFee: 2000, total: 97000, status: "delivered", paymentMethod: "wallet" },
];

const seedMedicineOrderItems = [
    { id: "ORI001", orderId: "ORD001", medicineId: "MED001", quantity: 1, price: 15000 },
    { id: "ORI002", orderId: "ORD001", medicineId: "MED002", quantity: 1, price: 45000 },
    { id: "ORI003", orderId: "ORD002", medicineId: "MED003", quantity: 2, price: 35000 },
    { id: "ORI004", orderId: "ORD002", medicineId: "MED004", quantity: 1, price: 32000 },
    { id: "ORI005", orderId: "ORD003", medicineId: "MED006", quantity: 1, price: 85000 },
];

const seedNotifications = [
    { id: "NTF001", userId: USER_IDS.evan, type: "order", title: "Pesanan Obat Berhasil ✓", message: "Pesanan ORD001 telah selesai diproses. Obat sedang dalam perjalanan.", icon: "check_circle", iconBg: "bg-emerald-100", iconColor: "text-emerald-600", link: "/orders", actionText: "Lihat Pesanan", isRead: false },
    { id: "NTF002", userId: USER_IDS.evan, type: "appointment", title: "Konsultasi Selesai ✓", message: "Konsultasi dengan dr. Andi Wijaya telah selesai. Lihat ringkasan medis.", icon: "task_alt", iconBg: "bg-emerald-100", iconColor: "text-emerald-600", link: "/summary/1", actionText: "Lihat Ringkasan", isRead: false },
    { id: "NTF003", userId: USER_IDS.evan, type: "promo", title: "Promo Spesial! 🎉", message: "Diskon 20% untuk konsultasi pertama dengan dokter spesialis.", icon: "local_offer", iconBg: "bg-blue-100", iconColor: "text-blue-600", link: "/search", actionText: "Lihat Promo", isRead: false },
    { id: "NTF004", userId: USER_IDS.evan, type: "promo", title: "Cek Lab dari Rumah", message: "Layanan lab dari rumah kini tersedia! Nikmati kemudahan cek kesehatan.", icon: "science", iconBg: "bg-rose-100", iconColor: "text-rose-600", link: "/lab", actionText: "Pesan Sekarang", isRead: true },
];

const seedMedicineReminders = [
    { id: "MR001", userId: USER_IDS.evan, medicineName: "Paracetamol 500mg", dosage: "3x1 sesudah makan", scheduledTime: "08:00", reminderDate: "2026-01-09", taken: true, takenAt: new Date("2026-01-09T08:15:00") },
    { id: "MR002", userId: USER_IDS.evan, medicineName: "Paracetamol 500mg", dosage: "3x1 sesudah makan", scheduledTime: "12:00", reminderDate: "2026-01-09", taken: false },
    { id: "MR003", userId: USER_IDS.evan, medicineName: "Paracetamol 500mg", dosage: "3x1 sesudah makan", scheduledTime: "19:00", reminderDate: "2026-01-09", taken: false },
    { id: "MR004", userId: USER_IDS.evan, medicineName: "Vitamin C 500mg", dosage: "1x1 sesudah makan", scheduledTime: "08:00", reminderDate: "2026-01-09", taken: true, takenAt: new Date("2026-01-09T08:15:00") },
];

const seedControlSchedules = [
    { id: "CS001", userId: USER_IDS.evan, doctorId: "DOC002", scheduledDate: "2026-01-12", scheduledTime: "10:00", status: "pending", notes: "Kontrol pasca konsultasi" },
];

const seedUserWallets = [
    { userId: USER_IDS.evan, balance: 500000 },
    { userId: USER_IDS.budi, balance: 250000 },
    { userId: USER_IDS.siti, balance: 100000 },
];

const seedTransactions = [
    { id: "TRX001", userId: USER_IDS.evan, type: "topup", amount: 500000, description: "Top up saldo", status: "completed" },
    { id: "TRX002", userId: USER_IDS.evan, type: "payment", amount: -72000, description: "Pembelian Obat - ORD001", referenceId: "ORD001", referenceType: "order", status: "completed" },
    { id: "TRX003", userId: USER_IDS.evan, type: "payment", amount: -150000, description: "Konsultasi - dr. Andi Wijaya", referenceId: "CNS001", referenceType: "consultation", status: "completed" },
];

const seedPaymentMethods = [
    { id: "PMT001", name: "Dompet Sehat", icon: "account_balance_wallet", isActive: true },
    { id: "PMT002", name: "Transfer Bank", icon: "account_balance", isActive: true },
    { id: "PMT003", name: "QRIS", icon: "qr_code", isActive: true },
];

// ============================================
// Seed Function
// ============================================
async function seed() {
    console.log("🌱 Starting database seed...");

    try {
        // Clear existing data
        console.log("🗑️  Clearing existing data...");
        await db.delete(medicineReminders);
        await db.delete(controlSchedules);
        await db.delete(notifications);
        await db.delete(transactions);
        await db.delete(userWallets);
        await db.delete(medicineOrderItems);
        await db.delete(medicineOrders);
        await db.delete(prescriptionItems);
        await db.delete(prescriptions);
        await db.delete(consultations);
        await db.delete(doctorSchedules);
        await db.delete(doctors);
        await db.delete(hospitals);
        await db.delete(labTests);
        await db.delete(medicines);
        await db.delete(pharmacies);
        await db.delete(articles);
        await db.delete(userAllergies);
        await db.delete(accounts);
        await db.delete(users);
        await db.delete(paymentMethods);

        // Insert data
        console.log("📝 Inserting users...");
        await db.insert(users).values(seedUsers);

        // Hash password for seed accounts (password: password123)
        console.log("🔐 Creating user accounts with passwords...");
        const hashedPassword = await bcrypt.hash("password123", 10);
        const seedAccounts = Object.values(USER_IDS).map(userId => ({
            userId,
            accountId: userId,
            providerId: "credential",
            password: hashedPassword,
        }));
        await db.insert(accounts).values(seedAccounts);

        console.log("🏥 Inserting hospitals...");
        await db.insert(hospitals).values(seedHospitals);

        console.log("👨‍⚕️ Inserting doctors...");
        await db.insert(doctors).values(seedDoctors);

        console.log("📅 Inserting doctor schedules...");
        await db.insert(doctorSchedules).values(seedDoctorSchedules);

        console.log("🏪 Inserting pharmacies...");
        await db.insert(pharmacies).values(seedPharmacies);

        console.log("💊 Inserting medicines...");
        await db.insert(medicines).values(seedMedicines);

        console.log("🔬 Inserting lab tests...");
        await db.insert(labTests).values(seedLabTests);

        console.log("📰 Inserting articles...");
        await db.insert(articles).values(seedArticles);

        console.log("🗣️ Inserting consultations...");
        await db.insert(consultations).values(seedConsultations);

        console.log("📋 Inserting prescriptions...");
        await db.insert(prescriptions).values(seedPrescriptions);
        await db.insert(prescriptionItems).values(seedPrescriptionItems);

        console.log("📦 Inserting medicine orders...");
        await db.insert(medicineOrders).values(seedMedicineOrders);
        await db.insert(medicineOrderItems).values(seedMedicineOrderItems);

        console.log("🔔 Inserting notifications...");
        await db.insert(notifications).values(seedNotifications);

        console.log("⏰ Inserting medicine reminders...");
        await db.insert(medicineReminders).values(seedMedicineReminders);

        console.log("📆 Inserting control schedules...");
        await db.insert(controlSchedules).values(seedControlSchedules);

        console.log("💰 Inserting wallets and transactions...");
        await db.insert(userWallets).values(seedUserWallets);
        await db.insert(transactions).values(seedTransactions);

        console.log("💳 Inserting payment methods...");
        await db.insert(paymentMethods).values(seedPaymentMethods);

        console.log("✅ Database seeded successfully!");
    } catch (error) {
        console.error("❌ Seed failed:", error);
        throw error;
    } finally {
        await client.end();
    }
}

seed();
