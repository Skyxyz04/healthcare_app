/**
 * Cart Page
 * Shopping cart for Apotek Anugerah Sehat internal pharmacy
 */
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Icon from '../components/ui/Icon';
import { useCart } from '../contexts/CartContext';
import { useWallet } from '../contexts/WalletContext';
import { useAuth } from '../hooks';

const Cart = () => {
    const navigate = useNavigate();
    const { user, isAuthenticated, isLoading: authLoading } = useAuth();
    const {
        items,
        itemCount,
        subtotal,
        deliveryFee,
        serviceFee,
        total,
        isLoading,
        removeFromCart,
        updateQuantity,
        clearCart,
        checkout
    } = useCart();
    const { balance, deduct } = useWallet();
    const [paymentMethod, setPaymentMethod] = useState('wallet');
    const [isProcessing, setIsProcessing] = useState(false);
    const [error, setError] = useState('');

    // Fixed pharmacy for Apotek - always Anugerah Sehat
    const anugerahSehatPharmacy = {
        id: 'PHR001',
        name: 'Apotek Anugerah Sehat',
        location: 'Klinik Anugerah Sehat',
        rating: 5.0,
        deliveryTime: '10-20 menit'
    };

    const handleCheckout = async () => {
        // For development: use a default user ID if not logged in
        const userId = user?.id || '11111111-1111-1111-1111-111111111111';

        if (items.length === 0) {
            setError('Keranjang kosong');
            return;
        }

        if (paymentMethod === 'wallet' && balance < total) {
            setError('Saldo Dompet Sehat tidak cukup');
            return;
        }

        setIsProcessing(true);
        setError('');

        try {
            // Deduct from wallet
            if (paymentMethod === 'wallet') {
                deduct(total, 'Pembelian Obat - Apotek Anugerah Sehat');
            }

            // Create order with Anugerah Sehat pharmacy and user ID
            await checkout(anugerahSehatPharmacy.id, userId);

            // Navigate to success
            navigate('/notifications', {
                state: { message: 'Pesanan obat berhasil dibuat!' }
            });
        } catch (err) {
            setError(err.message || 'Gagal membuat pesanan');
        } finally {
            setIsProcessing(false);
        }
    };

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans text-[#0d141b] dark:text-white transition-colors">
                <Header />
                <main className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
                    <div className="mb-8 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                        <Link to="/" className="hover:text-primary">Beranda</Link>
                        <Icon name="chevron_right" size={16} />
                        <span className="text-primary font-medium">Keranjang</span>
                    </div>

                    <div className="text-center py-16">
                        <div className="size-24 mx-auto mb-6 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                            <Icon name="shopping_cart" size={48} className="text-slate-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-[#0d141b] dark:text-white mb-2">Keranjang Kosong</h2>
                        <p className="text-slate-500 dark:text-slate-400 mb-6">Belum ada obat di keranjang Anda</p>
                        <Link
                            to="/pharmacy"
                            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-bold text-white hover:bg-primary-dark transition-colors"
                        >
                            <Icon name="local_pharmacy" size={20} />
                            Belanja Sekarang
                        </Link>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans text-[#0d141b] dark:text-white transition-colors">
            <Header />

            <main className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
                {/* Breadcrumb */}
                <div className="mb-8 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <Link to="/" className="hover:text-primary">Beranda</Link>
                    <Icon name="chevron_right" size={16} />
                    <Link to="/pharmacy" className="hover:text-primary">Toko Sehat</Link>
                    <Icon name="chevron_right" size={16} />
                    <span className="text-primary font-medium">Keranjang</span>
                </div>

                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-2xl font-bold text-[#0d141b] dark:text-white sm:text-3xl">
                        Keranjang ({itemCount} item)
                    </h1>
                    <button
                        onClick={clearCart}
                        className="text-red-500 hover:underline text-sm font-medium"
                    >
                        Hapus Semua
                    </button>
                </div>

                <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
                    {/* Left Column - Cart Items */}
                    <div className="space-y-6">
                        {/* Cart Items */}
                        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1a2634] shadow-sm overflow-hidden">
                            {items.map((item, index) => (
                                <div
                                    key={item.id}
                                    className={`flex items-center gap-4 p-4 ${index !== items.length - 1 ? 'border-b border-slate-100 dark:border-slate-700' : ''}`}
                                >
                                    <div className="size-20 rounded-lg bg-slate-100 dark:bg-slate-700 overflow-hidden flex-shrink-0">
                                        {item.image ? (
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <Icon name="medication" size={32} className="text-slate-400" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-bold text-[#0d141b] dark:text-white truncate">{item.name}</h3>
                                        <p className="text-sm text-slate-500 dark:text-slate-400 truncate">{item.description}</p>
                                        <p className="text-primary font-bold mt-1">Rp {item.price?.toLocaleString('id-ID')}</p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-lg">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                                            >
                                                <Icon name="remove" size={18} />
                                            </button>
                                            <span className="w-10 text-center font-bold">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                                            >
                                                <Icon name="add" size={18} />
                                            </button>
                                        </div>
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                        >
                                            <Icon name="delete" size={20} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Pharmacy Info - Fixed Anugerah Sehat */}
                        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1a2634] p-6 shadow-sm">
                            <h3 className="font-bold text-[#0d141b] dark:text-white mb-4">Apotek</h3>
                            <div className="flex items-center gap-4 p-4 rounded-xl border-2 border-primary bg-blue-50 dark:bg-blue-900/20">
                                <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center">
                                    <Icon name="local_pharmacy" size={24} className="text-primary" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-bold text-[#0d141b] dark:text-white">{anugerahSehatPharmacy.name}</h4>
                                    <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400 mt-1">
                                        <span className="flex items-center gap-1">
                                            <Icon name="location_on" size={14} />
                                            {anugerahSehatPharmacy.location}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Icon name="star" size={14} filled className="text-amber-500" />
                                            {anugerahSehatPharmacy.rating}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Icon name="schedule" size={14} />
                                            {anugerahSehatPharmacy.deliveryTime}
                                        </span>
                                    </div>
                                </div>
                                <span className="text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">
                                    Apotek Klinik
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Order Summary */}
                    <div className="h-fit sticky top-24 space-y-6">
                        {/* Payment Method */}
                        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1a2634] p-6 shadow-sm">
                            <h3 className="font-bold text-[#0d141b] dark:text-white mb-4">Metode Pembayaran</h3>
                            <label
                                className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === 'wallet'
                                    ? 'border-primary bg-blue-50 dark:bg-blue-900/20'
                                    : 'border-slate-200 dark:border-slate-700'
                                    }`}
                            >
                                <input
                                    type="radio"
                                    name="payment"
                                    value="wallet"
                                    checked={paymentMethod === 'wallet'}
                                    onChange={() => setPaymentMethod('wallet')}
                                    className="hidden"
                                />
                                <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center">
                                    <Icon name="account_balance_wallet" size={20} className="text-primary" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-bold text-[#0d141b] dark:text-white">Dompet Sehat</h4>
                                    <p className="text-sm text-slate-500">Saldo: Rp {balance?.toLocaleString('id-ID')}</p>
                                </div>
                                {paymentMethod === 'wallet' && (
                                    <Icon name="check_circle" size={24} className="text-primary" />
                                )}
                            </label>
                            {paymentMethod === 'wallet' && balance < total && (
                                <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                                    <Icon name="warning" size={16} />
                                    Saldo tidak cukup. <Link to="/wallet" className="underline">Top up sekarang</Link>
                                </p>
                            )}
                        </div>

                        {/* Order Summary */}
                        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1a2634] p-6 shadow-sm">
                            <h3 className="font-bold text-[#0d141b] dark:text-white mb-4">Ringkasan Pesanan</h3>

                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                                    <span>Subtotal ({itemCount} item)</span>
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

                            {error && (
                                <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-600 text-sm">
                                    {error}
                                </div>
                            )}

                            <button
                                onClick={handleCheckout}
                                disabled={isProcessing || (paymentMethod === 'wallet' && balance < total)}
                                className="mt-6 w-full rounded-xl bg-primary py-3.5 font-bold text-white hover:bg-primary-dark transition-colors shadow-lg shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {isProcessing ? (
                                    <>
                                        <Icon name="progress_activity" size={20} className="animate-spin" />
                                        Memproses...
                                    </>
                                ) : (
                                    <>
                                        <Icon name="shopping_bag" size={20} />
                                        Bayar Sekarang
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Cart;
