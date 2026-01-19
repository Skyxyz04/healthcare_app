/**
 * Order History Page
 * List of completed medicine orders
 */
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Icon from '../components/ui/Icon';

const OrderHistory = () => {
    const [selectedOrder, setSelectedOrder] = useState(null);

    // Mock orders - in real app would come from API/context
    const orders = [
        {
            id: 'ORD-2026-001',
            date: '9 Januari 2026',
            time: '10:30',
            status: 'delivered',
            statusText: 'Selesai',
            pharmacy: 'Apotek Anugerah Sehat',
            items: [
                { name: 'Paracetamol 500mg', qty: 1, price: 15000 },
                { name: 'Vitamin C 500mg', qty: 1, price: 45000 },
            ],
            subtotal: 60000,
            deliveryFee: 10000,
            serviceFee: 2000,
            total: 72000,
            paymentMethod: 'Dompet Sehat'
        },
        {
            id: 'ORD-2026-002',
            date: '8 Januari 2026',
            time: '14:15',
            status: 'delivered',
            statusText: 'Selesai',
            pharmacy: 'Apotek Kimia Farma',
            items: [
                { name: 'Amoxicillin 500mg', qty: 2, price: 35000 },
                { name: 'Obat Batuk Syrup', qty: 1, price: 32000 },
            ],
            subtotal: 102000,
            deliveryFee: 15000,
            serviceFee: 2000,
            total: 119000,
            paymentMethod: 'Dompet Sehat',
            prescriptionId: 'RX-2026-001'
        },
        {
            id: 'ORD-2026-003',
            date: '5 Januari 2026',
            time: '09:00',
            status: 'delivered',
            statusText: 'Selesai',
            pharmacy: 'Apotek Anugerah Sehat',
            items: [
                { name: 'Multivitamin Dewasa', qty: 1, price: 85000 },
            ],
            subtotal: 85000,
            deliveryFee: 10000,
            serviceFee: 2000,
            total: 97000,
            paymentMethod: 'Dompet Sehat'
        },
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'delivered':
                return 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30';
            case 'processing':
                return 'bg-blue-100 text-blue-600 dark:bg-blue-900/30';
            case 'cancelled':
                return 'bg-red-100 text-red-600 dark:bg-red-900/30';
            default:
                return 'bg-slate-100 text-slate-600';
        }
    };

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans text-[#0d141b] dark:text-white transition-colors">
            <Header />

            <main className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
                {/* Breadcrumb */}
                <div className="mb-8 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <Link to="/" className="hover:text-primary">Beranda</Link>
                    <Icon name="chevron_right" size={16} />
                    <Link to="/notifications" className="hover:text-primary">Notifikasi</Link>
                    <Icon name="chevron_right" size={16} />
                    <span className="text-primary font-medium">Riwayat Pesanan</span>
                </div>

                <div className="max-w-3xl mx-auto">
                    <h1 className="text-2xl font-bold text-[#0d141b] dark:text-white mb-6">Riwayat Pesanan Obat</h1>

                    {/* Orders List */}
                    <div className="space-y-4">
                        {orders.map((order) => (
                            <div
                                key={order.id}
                                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1a2634] shadow-sm overflow-hidden"
                            >
                                {/* Order Header */}
                                <div className="p-4 border-b border-slate-100 dark:border-slate-700">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center">
                                                <Icon name="receipt_long" size={20} className="text-primary" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-[#0d141b] dark:text-white">{order.id}</p>
                                                <p className="text-xs text-slate-500">{order.date} • {order.time}</p>
                                            </div>
                                        </div>
                                        <span className={`text-xs font-bold px-3 py-1 rounded-full ${getStatusColor(order.status)}`}>
                                            {order.statusText}
                                        </span>
                                    </div>
                                </div>

                                {/* Order Items */}
                                <div className="p-4">
                                    <div className="flex items-center gap-2 mb-3">
                                        <Icon name="local_pharmacy" size={16} className="text-slate-400" />
                                        <span className="text-sm text-slate-500 dark:text-slate-400">{order.pharmacy}</span>
                                        {order.prescriptionId && (
                                            <span className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-600 px-2 py-0.5 rounded-full">
                                                Resep: {order.prescriptionId}
                                            </span>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        {order.items.map((item, idx) => (
                                            <div key={idx} className="flex items-center justify-between text-sm">
                                                <div className="flex items-center gap-2">
                                                    <Icon name="medication" size={16} className="text-slate-400" />
                                                    <span className="text-[#0d141b] dark:text-white">{item.name}</span>
                                                    <span className="text-slate-400">x{item.qty}</span>
                                                </div>
                                                <span className="font-medium text-[#0d141b] dark:text-white">
                                                    Rp {item.price.toLocaleString('id-ID')}
                                                </span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Order Summary */}
                                    <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
                                        <div className="flex items-center justify-between">
                                            <div className="text-sm text-slate-500">
                                                <span>{order.items.length} item</span>
                                                <span className="mx-2">•</span>
                                                <span>{order.paymentMethod}</span>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-xs text-slate-400">Total Pembayaran</p>
                                                <p className="font-bold text-primary">
                                                    Rp {order.total.toLocaleString('id-ID')}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="mt-4 flex gap-3">
                                        <button
                                            onClick={() => setSelectedOrder(selectedOrder === order.id ? null : order.id)}
                                            className="flex-1 text-center py-2 text-sm font-medium text-primary border border-primary rounded-lg hover:bg-primary/5"
                                        >
                                            {selectedOrder === order.id ? 'Tutup Detail' : 'Lihat Detail'}
                                        </button>
                                        <Link
                                            to="/pharmacy"
                                            className="flex-1 text-center py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary-dark"
                                        >
                                            Pesan Lagi
                                        </Link>
                                    </div>

                                    {/* Expanded Details */}
                                    {selectedOrder === order.id && (
                                        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700 space-y-2 text-sm">
                                            <div className="flex justify-between text-slate-500">
                                                <span>Subtotal</span>
                                                <span>Rp {order.subtotal.toLocaleString('id-ID')}</span>
                                            </div>
                                            <div className="flex justify-between text-slate-500">
                                                <span>Biaya Pengiriman</span>
                                                <span>Rp {order.deliveryFee.toLocaleString('id-ID')}</span>
                                            </div>
                                            <div className="flex justify-between text-slate-500">
                                                <span>Biaya Layanan</span>
                                                <span>Rp {order.serviceFee.toLocaleString('id-ID')}</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {orders.length === 0 && (
                        <div className="text-center py-16">
                            <div className="size-24 mx-auto mb-6 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                                <Icon name="receipt_long" size={48} className="text-slate-400" />
                            </div>
                            <h2 className="text-xl font-bold text-[#0d141b] dark:text-white mb-2">Belum Ada Pesanan</h2>
                            <p className="text-slate-500 dark:text-slate-400 mb-6">Anda belum memiliki riwayat pesanan obat</p>
                            <Link
                                to="/pharmacy"
                                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-bold text-white hover:bg-primary-dark transition-colors"
                            >
                                <Icon name="local_pharmacy" size={20} />
                                Belanja Sekarang
                            </Link>
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default OrderHistory;
