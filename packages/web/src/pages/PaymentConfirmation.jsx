
import React from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import TimerWarning from '../components/cards/TimerWarning';
import BookingSummaryCard from '../components/cards/BookingSummaryCard';
import PaymentMethodSelection from '../components/cards/PaymentMethodSelection';
import OrderSummary from '../components/cards/OrderSummary';
import Icon from '../components/ui/Icon';

const PaymentConfirmation = () => {
    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans text-[#0d141b] dark:text-white transition-colors">
            <Header />

            <main className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
                {/* Breadcrumb */}
                <div className="mb-8 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <a href="/" className="hover:text-primary">Beranda</a>
                    <Icon name="chevron_right" size={16} />
                    <a href="/search" className="hover:text-primary">Cari Dokter</a>
                    <Icon name="chevron_right" size={16} />
                    <span className="text-primary font-medium">Pembayaran</span>
                </div>

                <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
                    {/* Left Column - Content */}
                    <div>
                        <h1 className="mb-6 text-2xl font-bold text-[#0d141b] dark:text-white">Konfirmasi Pembayaran</h1>

                        <TimerWarning />
                        <BookingSummaryCard />
                        <PaymentMethodSelection />

                        {/* Help Section */}
                        <div className="mt-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2634] p-5">
                            <h3 className="mb-2 font-bold text-[#0d141b] dark:text-white">Butuh Bantuan?</h3>
                            <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
                                Jika Anda mengalami kendala saat melakukan pembayaran, silakan hubungi tim support kami.
                            </p>
                            <button className="flex items-center gap-2 text-primary hover:underline font-bold text-sm">
                                <Icon name="support_agent" size={20} />
                                Hubungi Customer Service
                            </button>
                        </div>
                    </div>

                    {/* Right Column - Sticky Order Summary */}
                    <div className="h-fit">
                        <OrderSummary />
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default PaymentConfirmation;
