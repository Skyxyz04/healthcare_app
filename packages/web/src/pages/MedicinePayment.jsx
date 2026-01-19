
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Icon from '../components/ui/Icon';
import { useWallet } from '../contexts/WalletContext';

const MedicinePayment = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { balance, deduct } = useWallet();
    const [selectedPayment, setSelectedPayment] = useState('dompet');
    const [countdown, setCountdown] = useState({ minutes: 14, seconds: 59 });
    const [error, setError] = useState('');

    // Get data from navigation state or use defaults
    const stateData = location.state || {};
    const medicines = stateData.medicines || [
        { id: 1, name: "Paracetamol 500mg", dose: "3x1 sesudah makan", qty: "1 Strip (10 tablet)", price: 15000 },
        { id: 2, name: "Vitamin C 500mg", dose: "1x1 sesudah makan", qty: "1 Botol (30 tablet)", price: 45000 },
        { id: 3, name: "Obat Batuk Syrup", dose: "3x1 sendok takar", qty: "1 Botol (60ml)", price: 32000 },
    ];
    const pharmacy = stateData.pharmacy || { name: "Apotek Sehat Jaya", deliveryTime: "15-30 menit" };
    const subtotal = stateData.subtotal ?? 92000;
    const deliveryFee = stateData.deliveryFee ?? 10000;
    const serviceFee = stateData.serviceFee ?? 2000;
    const total = stateData.total ?? 104000;

    const paymentMethods = [
        { id: 'dompet', name: 'Dompet Sehat', icon: '💙', type: 'Dompet', balance: balance },
        { id: 'gopay', name: 'GoPay', icon: '💚', type: 'E-Wallet' },
        { id: 'ovo', name: 'OVO', icon: '💜', type: 'E-Wallet' },
        { id: 'dana', name: 'DANA', icon: '💙', type: 'E-Wallet' },
        { id: 'shopeepay', name: 'ShopeePay', icon: '🧡', type: 'E-Wallet' },
        { id: 'bca', name: 'BCA Virtual Account', icon: '🏦', type: 'Bank Transfer' },
        { id: 'mandiri', name: 'Mandiri Virtual Account', icon: '🏦', type: 'Bank Transfer' },
    ];

    const handlePayment = () => {
        setError('');

        if (selectedPayment === 'dompet') {
            // Use wallet balance
            if (balance < total) {
                setError('Saldo tidak mencukupi. Silakan top up terlebih dahulu atau pilih metode pembayaran lain.');
                return;
            }

            // Deduct from wallet
            const success = deduct(total, `Beli Obat - ${pharmacy.name}`);
            if (success) {
                navigate('/notifications');
            } else {
                setError('Pembayaran gagal. Silakan coba lagi.');
            }
        } else {
            // For other payment methods, just navigate (simulate payment)
            navigate('/notifications');
        }
    };

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans text-[#0d141b] dark:text-white transition-colors">
            <Header />

            <main className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
                {/* Breadcrumb */}
                <div className="mb-8 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <Link to="/" className="hover:text-emerald-600">Beranda</Link>
                    <Icon name="chevron_right" size={16} />
                    <Link to="/tebus-obat" className="hover:text-emerald-600">Tebus Obat</Link>
                    <Icon name="chevron_right" size={16} />
                    <span className="text-emerald-600 font-medium">Pembayaran</span>
                </div>

                <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
                    {/* Left Column */}
                    <div className="space-y-6">
                        <h1 className="text-2xl font-bold text-[#0d141b] dark:text-white">Pembayaran Obat</h1>

                        {/* Timer Warning */}
                        <div className="rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border border-amber-200 dark:border-amber-800 p-4">
                            <div className="flex items-center gap-3">
                                <div className="flex items-center justify-center size-10 rounded-full bg-amber-100 dark:bg-amber-900/50">
                                    <Icon name="timer" size={24} className="text-amber-600" />
                                </div>
                                <div>
                                    <p className="font-bold text-amber-800 dark:text-amber-200">Selesaikan Pembayaran Dalam</p>
                                    <p className="text-2xl font-bold text-amber-600">{countdown.minutes}:{countdown.seconds.toString().padStart(2, '0')}</p>
                                </div>
                            </div>
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-4">
                                <div className="flex items-center gap-3">
                                    <Icon name="error" size={24} className="text-red-600" />
                                    <p className="text-red-800 dark:text-red-200">{error}</p>
                                </div>
                            </div>
                        )}

                        {/* Medicine List */}
                        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1a2634] p-6 shadow-sm">
                            <h3 className="font-bold text-[#0d141b] dark:text-white mb-4 flex items-center gap-2">
                                <Icon name="medication" size={20} className="text-emerald-600" />
                                Daftar Obat ({medicines.length} item)
                            </h3>
                            <div className="space-y-4">
                                {medicines.map((med) => (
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

                        {/* Pharmacy Info */}
                        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1a2634] p-6 shadow-sm">
                            <h3 className="font-bold text-[#0d141b] dark:text-white mb-4 flex items-center gap-2">
                                <Icon name="local_pharmacy" size={20} className="text-emerald-600" />
                                Apotek Pengirim
                            </h3>
                            <div className="flex items-center gap-4">
                                <div className="size-14 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                                    <Icon name="storefront" size={28} className="text-emerald-600" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-[#0d141b] dark:text-white">{pharmacy.name}</h4>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1">
                                        <Icon name="schedule" size={14} />
                                        Estimasi pengiriman: {pharmacy.deliveryTime}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Payment Methods */}
                        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1a2634] p-6 shadow-sm">
                            <h3 className="font-bold text-[#0d141b] dark:text-white mb-4">Metode Pembayaran</h3>

                            {/* Dompet Sehat */}
                            <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">Dompet Sehat</p>
                            <div className="mb-6">
                                <label
                                    className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${selectedPayment === 'dompet'
                                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-900/20'
                                        : 'border-slate-200 dark:border-slate-700 hover:border-emerald-500/50'
                                        }`}
                                >
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="dompet"
                                        checked={selectedPayment === 'dompet'}
                                        onChange={() => setSelectedPayment('dompet')}
                                        className="hidden"
                                    />
                                    <div className="flex size-10 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
                                        <Icon name="account_balance_wallet" size={24} className="text-blue-600" />
                                    </div>
                                    <div className="flex-1">
                                        <span className="font-medium text-[#0d141b] dark:text-white">Dompet Sehat</span>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">
                                            Saldo: <span className={balance >= total ? 'text-emerald-600 font-bold' : 'text-red-500 font-bold'}>
                                                Rp {balance.toLocaleString('id-ID')}
                                            </span>
                                            {balance < total && (
                                                <span className="ml-2 text-red-500">(Tidak cukup)</span>
                                            )}
                                        </p>
                                    </div>
                                    {selectedPayment === 'dompet' && (
                                        <Icon name="check_circle" size={24} className="text-emerald-600" />
                                    )}
                                </label>
                                {balance < total && selectedPayment === 'dompet' && (
                                    <Link to="/wallet" className="mt-2 inline-flex items-center gap-1 text-sm text-primary font-bold hover:underline">
                                        <Icon name="add" size={16} />
                                        Top Up Sekarang
                                    </Link>
                                )}
                            </div>

                            {/* E-Wallet */}
                            <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">E-Wallet</p>
                            <div className="grid grid-cols-2 gap-2 mb-6">
                                {paymentMethods.filter(p => p.type === 'E-Wallet').map((method) => (
                                    <label
                                        key={method.id}
                                        className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${selectedPayment === method.id
                                            ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-900/20'
                                            : 'border-slate-200 dark:border-slate-700 hover:border-emerald-500/50'
                                            }`}
                                    >
                                        <input
                                            type="radio"
                                            name="payment"
                                            value={method.id}
                                            checked={selectedPayment === method.id}
                                            onChange={() => setSelectedPayment(method.id)}
                                            className="hidden"
                                        />
                                        <span className="text-xl">{method.icon}</span>
                                        <span className="font-medium text-sm text-[#0d141b] dark:text-white">{method.name}</span>
                                        {selectedPayment === method.id && (
                                            <Icon name="check_circle" size={18} className="ml-auto text-emerald-600" />
                                        )}
                                    </label>
                                ))}
                            </div>

                            {/* Bank Transfer */}
                            <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">Transfer Bank</p>
                            <div className="space-y-2">
                                {paymentMethods.filter(p => p.type === 'Bank Transfer').map((method) => (
                                    <label
                                        key={method.id}
                                        className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${selectedPayment === method.id
                                            ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-900/20'
                                            : 'border-slate-200 dark:border-slate-700 hover:border-emerald-500/50'
                                            }`}
                                    >
                                        <input
                                            type="radio"
                                            name="payment"
                                            value={method.id}
                                            checked={selectedPayment === method.id}
                                            onChange={() => setSelectedPayment(method.id)}
                                            className="hidden"
                                        />
                                        <span className="text-2xl">{method.icon}</span>
                                        <span className="font-medium text-[#0d141b] dark:text-white">{method.name}</span>
                                        <div className={`ml-auto size-5 rounded-full border-2 flex items-center justify-center ${selectedPayment === method.id
                                            ? 'border-emerald-600 bg-emerald-600'
                                            : 'border-slate-300 dark:border-slate-600'
                                            }`}>
                                            {selectedPayment === method.id && (
                                                <Icon name="check" size={12} className="text-white" />
                                            )}
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Help */}
                        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1a2634] p-5">
                            <h3 className="mb-2 font-bold text-[#0d141b] dark:text-white">Butuh Bantuan?</h3>
                            <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
                                Jika Anda mengalami kendala saat melakukan pembayaran, silakan hubungi tim support kami.
                            </p>
                            <button className="flex items-center gap-2 text-emerald-600 hover:underline font-bold text-sm">
                                <Icon name="support_agent" size={20} />
                                Hubungi Customer Service
                            </button>
                        </div>
                    </div>

                    {/* Right Column - Order Summary */}
                    <div className="h-fit sticky top-24 space-y-6">
                        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1a2634] p-6 shadow-sm">
                            <h3 className="font-bold text-[#0d141b] dark:text-white mb-4">Ringkasan Pesanan</h3>

                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                                    <span>Subtotal Obat ({medicines.length} item)</span>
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
                                    <span className="text-xl text-emerald-600">Rp {total.toLocaleString('id-ID')}</span>
                                </div>
                            </div>

                            <button
                                onClick={handlePayment}
                                disabled={selectedPayment === 'dompet' && balance < total}
                                className="mt-6 w-full rounded-xl bg-emerald-600 py-4 font-bold text-white hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {selectedPayment === 'dompet' ? 'Bayar dengan Dompet Sehat' : 'Bayar Sekarang'}
                            </button>

                            <p className="mt-4 text-xs text-center text-slate-400 dark:text-slate-500">
                                Dengan melanjutkan, Anda menyetujui syarat dan ketentuan yang berlaku
                            </p>
                        </div>

                        {/* Delivery Info */}
                        <div className="rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800 p-4">
                            <div className="flex gap-3">
                                <Icon name="local_shipping" size={24} className="text-emerald-600 flex-shrink-0" />
                                <div>
                                    <p className="font-medium text-emerald-800 dark:text-emerald-200 text-sm">Info Pengiriman</p>
                                    <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">
                                        Obat akan dikirim segera setelah pembayaran dikonfirmasi. Estimasi tiba: {pharmacy.deliveryTime}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Security Badge */}
                        <div className="rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4">
                            <div className="flex items-center gap-3">
                                <Icon name="verified_user" size={24} className="text-slate-600 dark:text-slate-400" />
                                <div>
                                    <p className="font-medium text-[#0d141b] dark:text-white text-sm">Pembayaran Aman</p>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">Dilindungi enkripsi SSL 256-bit</p>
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

export default MedicinePayment;
