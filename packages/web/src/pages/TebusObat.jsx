
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Icon from '../components/ui/Icon';
import { usePharmacies } from '../hooks';

const TebusObat = () => {
    const navigate = useNavigate();
    const [selectedPharmacy, setSelectedPharmacy] = useState(null);

    // Mock prescription data (would come from consultation/state in real app)
    const prescription = {
        doctorName: "dr. Andi Wijaya",
        date: "6 Januari 2026",
        consultationId: "CONS-2026-001",
        medicines: [
            { id: 1, name: "Paracetamol 500mg", dose: "3x1 sesudah makan", qty: "1 Strip (10 tablet)", price: 15000 },
            { id: 2, name: "Vitamin C 500mg", dose: "1x1 sesudah makan", qty: "1 Botol (30 tablet)", price: 45000 },
            { id: 3, name: "Obat Batuk Syrup", dose: "3x1 sendok takar", qty: "1 Botol (60ml)", price: 32000 },
        ]
    };

    // Mock pharmacies (fallback)
    const mockPharmacies = [
        { id: 1, name: "Apotek Sehat Jaya", distance: "0.5 km", rating: 4.8, deliveryTime: "15-30 menit", isOpen: true },
        { id: 2, name: "Apotek Kimia Farma", distance: "1.2 km", rating: 4.9, deliveryTime: "20-40 menit", isOpen: true },
        { id: 3, name: "Apotek Century", distance: "2.0 km", rating: 4.7, deliveryTime: "30-45 menit", isOpen: true },
    ];

    // Fetch pharmacies from API with fallback to mock data
    const { data: apiPharmacies, isLoading } = usePharmacies();
    const pharmacies = apiPharmacies?.length > 0 ? apiPharmacies : mockPharmacies;

    // Set default selected pharmacy when data loads
    useEffect(() => {
        if (pharmacies?.length > 0 && selectedPharmacy === null) {
            setSelectedPharmacy(pharmacies[0].id);
        }
    }, [pharmacies, selectedPharmacy]);

    const subtotal = prescription.medicines.reduce((acc, item) => acc + item.price, 0);
    const deliveryFee = 10000;
    const serviceFee = 2000;
    const total = subtotal + deliveryFee + serviceFee;

    const handleConfirmOrder = () => {
        const selectedPharmacyData = pharmacies.find(p => p.id === selectedPharmacy);
        navigate('/payment/medicine', {
            state: {
                from: 'tebus-obat',
                medicines: prescription.medicines,
                pharmacy: selectedPharmacyData,
                subtotal,
                deliveryFee,
                serviceFee,
                total
            }
        });
    };

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans text-[#0d141b] dark:text-white transition-colors">
            <Header />

            <main className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
                {/* Breadcrumb */}
                <div className="mb-8 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <Link to="/" className="hover:text-primary">Beranda</Link>
                    <Icon name="chevron_right" size={16} />
                    <Link to="/summary/1" className="hover:text-primary">Ringkasan Medis</Link>
                    <Icon name="chevron_right" size={16} />
                    <span className="text-primary font-medium">Tebus Obat</span>
                </div>

                {/* Page Header */}
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-[#0d141b] dark:text-white sm:text-3xl">
                        Tebus Resep Obat
                    </h1>
                    <p className="mt-2 text-slate-500 dark:text-slate-400">
                        Pilih apotek dan konfirmasi pesanan obat Anda
                    </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
                    {/* Left Column */}
                    <div className="space-y-6">
                        {/* Prescription Info */}
                        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1a2634] p-6 shadow-sm">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="flex size-10 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
                                    <Icon name="description" size={20} className="text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-[#0d141b] dark:text-white">Resep Digital</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">
                                        ID: {prescription.consultationId}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-700 pt-4">
                                <span>Dokter: {prescription.doctorName}</span>
                                <span>Tanggal: {prescription.date}</span>
                            </div>
                        </div>

                        {/* Medicine List */}
                        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1a2634] p-6 shadow-sm">
                            <h3 className="font-bold text-[#0d141b] dark:text-white mb-4">Daftar Obat</h3>
                            <div className="space-y-4">
                                {prescription.medicines.map((med) => (
                                    <div key={med.id} className="flex items-start gap-4 pb-4 border-b border-slate-100 dark:border-slate-700 last:border-0 last:pb-0">
                                        <div className="flex size-12 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex-shrink-0">
                                            <Icon name="medication" size={24} className="text-emerald-600" />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-bold text-[#0d141b] dark:text-white">{med.name}</h4>
                                            <p className="text-sm text-slate-500 dark:text-slate-400">{med.dose}</p>
                                            <p className="text-xs text-slate-400 dark:text-slate-500">Qty: {med.qty}</p>
                                        </div>
                                        <span className="font-bold text-[#0d141b] dark:text-white">
                                            Rp {med.price.toLocaleString('id-ID')}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Pharmacy Selection - External Pharmacies */}
                        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1a2634] p-6 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <h3 className="font-bold text-[#0d141b] dark:text-white">Pilih Apotek</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Apotek mitra untuk resep dokter</p>
                                </div>
                                <span className="text-xs font-bold text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30 px-3 py-1 rounded-full">
                                    Apotek Mitra
                                </span>
                            </div>
                            <div className="space-y-3">
                                {pharmacies.map((pharmacy) => (
                                    <label
                                        key={pharmacy.id}
                                        className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${selectedPharmacy === pharmacy.id
                                            ? 'border-primary bg-blue-50 dark:bg-blue-900/20'
                                            : 'border-slate-200 dark:border-slate-700 hover:border-primary/50'
                                            }`}
                                    >
                                        <input
                                            type="radio"
                                            name="pharmacy"
                                            value={pharmacy.id}
                                            checked={selectedPharmacy === pharmacy.id}
                                            onChange={() => setSelectedPharmacy(pharmacy.id)}
                                            className="hidden"
                                        />
                                        <div className={`flex size-5 items-center justify-center rounded-full border-2 ${selectedPharmacy === pharmacy.id
                                            ? 'border-primary bg-primary'
                                            : 'border-slate-300 dark:border-slate-600'
                                            }`}>
                                            {selectedPharmacy === pharmacy.id && (
                                                <Icon name="check" size={12} className="text-white" />
                                            )}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2">
                                                <h4 className="font-bold text-[#0d141b] dark:text-white">{pharmacy.name}</h4>
                                                {pharmacy.isOpen && (
                                                    <span className="text-xs bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 px-2 py-0.5 rounded-full">
                                                        Buka
                                                    </span>
                                                )}
                                            </div>
                                            <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400 mt-1">
                                                <span className="flex items-center gap-1">
                                                    <Icon name="location_on" size={14} />
                                                    {pharmacy.distance}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Icon name="star" size={14} filled className="text-amber-500" />
                                                    {pharmacy.rating}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Icon name="schedule" size={14} />
                                                    {pharmacy.deliveryTime}
                                                </span>
                                            </div>
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Order Summary */}
                    <div className="h-fit sticky top-24 space-y-6">
                        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1a2634] p-6 shadow-sm">
                            <h3 className="font-bold text-[#0d141b] dark:text-white mb-4">Ringkasan Pesanan</h3>

                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                                    <span>Subtotal Obat ({prescription.medicines.length} item)</span>
                                    <span>Rp {subtotal.toLocaleString('id-ID')}</span>
                                </div>
                                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                                    <span>Biaya Pengiriman</span>
                                    <span>Rp {deliveryFee.toLocaleString('id-ID')}</span>
                                </div>
                                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                                    <span>Biaya Layanan</span>
                                    <span>Rp {serviceFee.toLocaleString('id-ID')}</span>
                                </div>
                                <div className="flex justify-between font-bold text-[#0d141b] dark:text-white pt-3 border-t border-slate-200 dark:border-slate-700">
                                    <span>Total Pembayaran</span>
                                    <span className="text-xl text-primary">Rp {total.toLocaleString('id-ID')}</span>
                                </div>
                            </div>

                            <button
                                onClick={handleConfirmOrder}
                                className="mt-6 w-full rounded-xl bg-primary py-3.5 font-bold text-white hover:bg-primary-dark transition-colors shadow-lg shadow-blue-500/30"
                            >
                                Konfirmasi Pesanan
                            </button>

                            <p className="mt-4 text-xs text-center text-slate-400 dark:text-slate-500">
                                Dengan melanjutkan, Anda menyetujui syarat dan ketentuan yang berlaku
                            </p>
                        </div>

                        {/* Info Box */}
                        <div className="rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 p-4">
                            <div className="flex gap-3">
                                <Icon name="info" size={20} className="text-primary flex-shrink-0 mt-0.5" />
                                <div className="text-sm text-slate-600 dark:text-slate-300">
                                    <p className="font-medium mb-1">Informasi Penting</p>
                                    <ul className="list-disc list-inside space-y-1 text-slate-500 dark:text-slate-400">
                                        <li>Obat akan dikirim setelah pembayaran dikonfirmasi</li>
                                        <li>Resep digital berlaku 3 hari sejak konsultasi</li>
                                        <li>Untuk obat tertentu, diperlukan verifikasi resep asli</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default TebusObat;
