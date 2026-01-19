
import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useWallet } from '../../contexts/WalletContext';
import Icon from '../ui/Icon';

const OrderSummary = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const doctorId = searchParams.get('doctor');
    const appointmentType = searchParams.get('type') || 'online';

    const { balance, deduct } = useWallet();
    const [selectedPayment, setSelectedPayment] = useState('dompet');
    const [error, setError] = useState('');

    const consultationFee = 35000;
    const serviceFee = 2500;
    const tax = 4125;
    const discount = 5000;
    const total = consultationFee + serviceFee + tax - discount;

    const handlePayment = () => {
        setError('');

        if (selectedPayment === 'dompet') {
            if (balance < total) {
                setError('Saldo tidak mencukupi');
                return;
            }

            const success = deduct(total, 'Konsultasi Dokter');
            if (success) {
                // Navigate to chat with doctor ID for online consultations
                // For offline, go to notifications
                if (appointmentType === 'offline') {
                    navigate('/notifications');
                } else {
                    navigate(`/doctor-chat?doctor=${doctorId}`);
                }
            } else {
                setError('Pembayaran gagal');
            }
        } else {
            if (appointmentType === 'offline') {
                navigate('/notifications');
            } else {
                navigate(`/doctor-chat?doctor=${doctorId}`);
            }
        }
    };

    return (
        <div className="sticky top-24 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2634] p-6 shadow-sm">
            <h3 className="mb-4 text-lg font-bold text-[#0d141b] dark:text-white">Rincian Pembayaran</h3>

            <div className="space-y-3 border-b border-slate-100 dark:border-slate-700 pb-4">
                <div className="flex justify-between text-sm">
                    <span className="text-slate-500 dark:text-slate-400">Biaya Konsultasi</span>
                    <span className="font-medium text-[#0d141b] dark:text-white">Rp {consultationFee.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-slate-500 dark:text-slate-400">Biaya Layanan</span>
                    <span className="font-medium text-[#0d141b] dark:text-white">Rp {serviceFee.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-slate-500 dark:text-slate-400">Pajak (PPN 11%)</span>
                    <span className="font-medium text-[#0d141b] dark:text-white">Rp {tax.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between text-sm text-emerald-500">
                    <span>Diskon Promo</span>
                    <span className="font-medium">-Rp {discount.toLocaleString('id-ID')}</span>
                </div>
            </div>

            <div className="mt-4 flex justify-between items-center mb-4">
                <span className="font-bold text-[#0d141b] dark:text-white">Total Bayar</span>
                <span className="text-xl font-bold text-primary">Rp {total.toLocaleString('id-ID')}</span>
            </div>

            {/* Payment Method Selection */}
            <div className="mb-4 space-y-2">
                <label
                    className={`flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all ${selectedPayment === 'dompet'
                        ? 'border-primary bg-blue-50 dark:bg-blue-900/20'
                        : 'border-slate-200 dark:border-slate-700'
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
                    <Icon name="account_balance_wallet" size={20} className="text-primary" />
                    <div className="flex-1">
                        <span className="text-sm font-medium text-[#0d141b] dark:text-white">Dompet Sehat</span>
                        <p className="text-xs text-slate-500">
                            Saldo: <span className={balance >= total ? 'text-emerald-600 font-bold' : 'text-red-500 font-bold'}>
                                Rp {balance.toLocaleString('id-ID')}
                            </span>
                        </p>
                    </div>
                    {selectedPayment === 'dompet' && (
                        <Icon name="check_circle" size={18} className="text-primary" />
                    )}
                </label>

                <label
                    className={`flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all ${selectedPayment === 'other'
                        ? 'border-primary bg-blue-50 dark:bg-blue-900/20'
                        : 'border-slate-200 dark:border-slate-700'
                        }`}
                >
                    <input
                        type="radio"
                        name="payment"
                        value="other"
                        checked={selectedPayment === 'other'}
                        onChange={() => setSelectedPayment('other')}
                        className="hidden"
                    />
                    <Icon name="credit_card" size={20} className="text-slate-400" />
                    <span className="text-sm font-medium text-[#0d141b] dark:text-white flex-1">Metode Lain</span>
                    {selectedPayment === 'other' && (
                        <Icon name="check_circle" size={18} className="text-primary" />
                    )}
                </label>
            </div>

            {error && (
                <p className="text-red-500 text-sm mb-4">{error}</p>
            )}

            <button
                onClick={handlePayment}
                disabled={selectedPayment === 'dompet' && balance < total}
                className="block w-full text-center rounded-xl bg-primary py-3 font-bold text-white hover:bg-primary-dark transition-colors shadow-lg shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {selectedPayment === 'dompet' ? 'Bayar dengan Dompet' : 'Bayar Sekarang'}
            </button>

            <p className="mt-4 text-center text-xs text-slate-400">
                Dengan melanjutkan, Anda menyetujui Syarat & Ketentuan layanan kami via HealthApp.
            </p>
        </div>
    );
};

export default OrderSummary;
