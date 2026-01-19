
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Icon from '../components/ui/Icon';
import { useWallet } from '../contexts/WalletContext';

const LabPayment = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { balance, deduct } = useWallet();
    const [selectedPayment, setSelectedPayment] = useState('dompet');
    const [countdown, setCountdown] = useState({ minutes: 14, seconds: 59 });
    const [error, setError] = useState('');

    // Get data from navigation state
    const { test, date, time, serviceType, total: baseTotal } = location.state || {
        test: { name: "Paket Cek Darah Lengkap", price: 350000, duration: "1 Hari" },
        date: "2026-01-08",
        time: "09:00",
        serviceType: "home",
        total: 375000
    };

    const homeServiceFee = serviceType === 'home' ? 25000 : 0;
    const adminFee = 2500;
    const total = (baseTotal || test?.price || 350000) + adminFee;

    const paymentMethods = [
        { id: 'dompet', name: 'Dompet Sehat', icon: 'wallet', type: 'Dompet' },
        { id: 'gopay', name: 'GoPay', icon: '💚', type: 'E-Wallet' },
        { id: 'ovo', name: 'OVO', icon: '💜', type: 'E-Wallet' },
        { id: 'dana', name: 'DANA', icon: '💙', type: 'E-Wallet' },
        { id: 'bca', name: 'BCA Virtual Account', icon: '🏦', type: 'Bank Transfer' },
        { id: 'mandiri', name: 'Mandiri Virtual Account', icon: '🏦', type: 'Bank Transfer' },
        { id: 'bni', name: 'BNI Virtual Account', icon: '🏦', type: 'Bank Transfer' },
    ];

    const handlePayment = () => {
        setError('');

        if (selectedPayment === 'dompet') {
            if (balance < total) {
                setError('Saldo tidak mencukupi. Silakan top up terlebih dahulu atau pilih metode pembayaran lain.');
                return;
            }

            const success = deduct(total, `Lab - ${test?.name || 'Pemeriksaan Lab'}`);
            if (success) {
                navigate('/notifications');
            } else {
                setError('Pembayaran gagal. Silakan coba lagi.');
            }
        } else {
            navigate('/notifications');
        }
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return '-';
        return new Date(dateStr).toLocaleDateString('id-ID', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    };

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans text-[#0d141b] dark:text-white transition-colors">
            <Header />

            <main className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
                {/* Breadcrumb */}
                <div className="mb-8 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <Link to="/" className="hover:text-purple-600">Beranda</Link>
                    <Icon name="chevron_right" size={16} />
                    <Link to="/lab" className="hover:text-purple-600">Lab & Tes</Link>
                    <Icon name="chevron_right" size={16} />
                    <span className="text-purple-600 font-medium">Pembayaran</span>
                </div>

                <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
                    {/* Left Column */}
                    <div className="space-y-6">
                        <h1 className="text-2xl font-bold text-[#0d141b] dark:text-white">Pembayaran Lab & Tes</h1>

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

                        {/* Test Summary */}
                        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1a2634] p-6 shadow-sm">
                            <h3 className="font-bold text-[#0d141b] dark:text-white mb-4 flex items-center gap-2">
                                <Icon name="science" size={20} className="text-purple-600" />
                                Detail Pemeriksaan
                            </h3>
                            <div className="flex items-start gap-4">
                                <div className="size-16 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center flex-shrink-0">
                                    <Icon name="biotech" size={32} className="text-purple-600" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-bold text-lg text-[#0d141b] dark:text-white">{test?.name}</h4>
                                    <div className="mt-2 space-y-1 text-sm text-slate-500 dark:text-slate-400">
                                        <p className="flex items-center gap-2">
                                            <Icon name="calendar_month" size={16} />
                                            {formatDate(date)}
                                        </p>
                                        <p className="flex items-center gap-2">
                                            <Icon name="schedule" size={16} />
                                            Pukul {time || '-'}
                                        </p>
                                        <p className="flex items-center gap-2">
                                            <Icon name={serviceType === 'home' ? 'home' : 'local_hospital'} size={16} />
                                            {serviceType === 'home' ? 'Home Service' : 'Kunjungi Lab'}
                                        </p>
                                    </div>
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
                                        ? 'border-purple-600 bg-purple-50 dark:bg-purple-900/20'
                                        : 'border-slate-200 dark:border-slate-700 hover:border-purple-500/50'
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
                                        <Icon name="check_circle" size={24} className="text-purple-600" />
                                    )}
                                </label>
                                {balance < total && selectedPayment === 'dompet' && (
                                    <Link to="/wallet" className="mt-2 inline-flex items-center gap-1 text-sm text-purple-600 font-bold hover:underline">
                                        <Icon name="add" size={16} />
                                        Top Up Sekarang
                                    </Link>
                                )}
                            </div>

                            {/* E-Wallet */}
                            <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">E-Wallet</p>
                            <div className="space-y-2 mb-6">
                                {paymentMethods.filter(p => p.type === 'E-Wallet').map((method) => (
                                    <label
                                        key={method.id}
                                        className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${selectedPayment === method.id
                                            ? 'border-purple-600 bg-purple-50 dark:bg-purple-900/20'
                                            : 'border-slate-200 dark:border-slate-700 hover:border-purple-500/50'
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
                                            ? 'border-purple-600 bg-purple-600'
                                            : 'border-slate-300 dark:border-slate-600'
                                            }`}>
                                            {selectedPayment === method.id && (
                                                <Icon name="check" size={12} className="text-white" />
                                            )}
                                        </div>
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
                                            ? 'border-purple-600 bg-purple-50 dark:bg-purple-900/20'
                                            : 'border-slate-200 dark:border-slate-700 hover:border-purple-500/50'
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
                                            ? 'border-purple-600 bg-purple-600'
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
                            <button className="flex items-center gap-2 text-purple-600 hover:underline font-bold text-sm">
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
                                    <span>Biaya Pemeriksaan</span>
                                    <span>Rp {test?.price?.toLocaleString('id-ID') || '350.000'}</span>
                                </div>
                                {serviceType === 'home' && (
                                    <div className="flex justify-between text-slate-500 dark:text-slate-400">
                                        <span>Biaya Home Service</span>
                                        <span>Rp {homeServiceFee.toLocaleString('id-ID')}</span>
                                    </div>
                                )}
                                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                                    <span>Biaya Admin</span>
                                    <span>Rp {adminFee.toLocaleString('id-ID')}</span>
                                </div>
                                <div className="flex justify-between font-bold text-[#0d141b] dark:text-white pt-3 border-t border-slate-200 dark:border-slate-700">
                                    <span>Total Pembayaran</span>
                                    <span className="text-xl text-purple-600">
                                        Rp {total.toLocaleString('id-ID')}
                                    </span>
                                </div>
                            </div>

                            <button
                                onClick={handlePayment}
                                disabled={selectedPayment === 'dompet' && balance < total}
                                className="mt-6 w-full rounded-xl bg-purple-600 py-4 font-bold text-white hover:bg-purple-700 transition-colors shadow-lg shadow-purple-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {selectedPayment === 'dompet' ? 'Bayar dengan Dompet Sehat' : 'Bayar Sekarang'}
                            </button>

                            <p className="mt-4 text-xs text-center text-slate-400 dark:text-slate-500">
                                Dengan melanjutkan, Anda menyetujui syarat dan ketentuan yang berlaku
                            </p>
                        </div>

                        {/* Security Badge */}
                        <div className="rounded-xl bg-purple-50 dark:bg-purple-900/20 border border-purple-100 dark:border-purple-800 p-4">
                            <div className="flex items-center gap-3">
                                <Icon name="verified_user" size={24} className="text-purple-600" />
                                <div>
                                    <p className="font-medium text-purple-800 dark:text-purple-200 text-sm">Pembayaran Aman</p>
                                    <p className="text-xs text-purple-600 dark:text-purple-400">Dilindungi enkripsi SSL 256-bit</p>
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

export default LabPayment;
