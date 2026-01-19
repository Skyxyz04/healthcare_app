
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Icon from '../components/ui/Icon';
import { useWallet } from '../contexts/WalletContext';

const MedicalWallet = () => {
    const { balance, transactions, savedCards, topUp, addCard, removeCard } = useWallet();
    const [showTopUpModal, setShowTopUpModal] = useState(false);
    const [showAddCardModal, setShowAddCardModal] = useState(false);
    const [topUpAmount, setTopUpAmount] = useState('');
    const [newCard, setNewCard] = useState({ number: '', name: '', expiry: '', cvv: '' });
    const transactionRef = React.useRef(null);

    const topUpOptions = [50000, 100000, 200000, 500000, 1000000];

    const handleTopUp = () => {
        const amount = parseInt(topUpAmount);
        if (topUp(amount)) {
            setTopUpAmount('');
            setShowTopUpModal(false);
        }
    };

    const handleDeleteCard = (cardId) => {
        if (confirm('Apakah Anda yakin ingin menghapus kartu ini?')) {
            removeCard(cardId);
        }
    };

    const handleAddCard = () => {
        if (newCard.number && newCard.name && newCard.expiry && newCard.cvv) {
            addCard(newCard);
            setNewCard({ number: '', name: '', expiry: '', cvv: '' });
            setShowAddCardModal(false);
        }
    };

    const scrollToTransactions = () => {
        transactionRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans text-[#0d141b] dark:text-white transition-colors">
            <Header />

            <main className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
                {/* Breadcrumb */}
                <div className="mb-8 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <Link to="/" className="hover:text-primary">Beranda</Link>
                    <Icon name="chevron_right" size={16} />
                    <span className="text-primary font-medium">Dompet Medis</span>
                </div>

                <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
                    {/* Left Column - Balance & Actions */}
                    <div className="space-y-6">
                        {/* Wallet Balance Card */}
                        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white shadow-lg">
                            <div className="relative z-10 flex flex-col justify-between h-full gap-6">
                                <div>
                                    <p className="text-sm font-medium text-blue-100 mb-1">Saldo Dompet Sehat</p>
                                    <h2 className="text-3xl font-bold">Rp {balance.toLocaleString('id-ID')}</h2>
                                </div>

                                <div className="flex gap-4">
                                    <button
                                        onClick={() => setShowTopUpModal(true)}
                                        className="flex items-center gap-2 rounded-lg bg-white/20 px-4 py-2 text-sm font-bold backdrop-blur-sm hover:bg-white/30 transition-colors"
                                    >
                                        <Icon name="add" size={20} />
                                        Top Up
                                    </button>
                                    <button
                                        onClick={scrollToTransactions}
                                        className="flex items-center gap-2 rounded-lg bg-white/20 px-4 py-2 text-sm font-bold backdrop-blur-sm hover:bg-white/30 transition-colors"
                                    >
                                        <Icon name="history" size={20} />
                                        Riwayat
                                    </button>
                                </div>
                            </div>

                            {/* Decorative background */}
                            <div className="absolute -right-4 -top-4 size-32 rounded-full bg-white/10 blur-2xl"></div>
                            <div className="absolute -bottom-8 -left-8 size-40 rounded-full bg-blue-400/20 blur-3xl"></div>
                        </div>

                        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2634] p-5 shadow-sm">
                            <h3 className="mb-4 font-bold text-[#0d141b] dark:text-white">Metode Pembayaran Tersimpan</h3>
                            <div className="space-y-3">
                                {savedCards.map(card => (
                                    <div key={card.id} className="flex items-center justify-between rounded-lg border border-slate-200 dark:border-slate-700 p-3">
                                        <div className="flex items-center gap-3">
                                            <Icon name="credit_card" className="text-slate-400" />
                                            <div className="text-sm">
                                                <p className="font-bold text-[#0d141b] dark:text-white">{card.type}</p>
                                                <p className="text-slate-500">**** {card.lastFour}</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleDeleteCard(card.id)}
                                            className="text-xs font-bold text-red-500 hover:underline"
                                        >
                                            Hapus
                                        </button>
                                    </div>
                                ))}
                                {savedCards.length === 0 && (
                                    <p className="text-sm text-slate-500 text-center py-2">Belum ada kartu tersimpan</p>
                                )}
                                <button
                                    onClick={() => setShowAddCardModal(true)}
                                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-50 dark:bg-slate-800 py-3 text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                                >
                                    <Icon name="add" size={18} />
                                    Tambah Kartu Baru
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Transactions */}
                    <div ref={transactionRef} className="h-fit">
                        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2634] p-6 shadow-sm">
                            <h3 className="mb-6 text-lg font-bold text-[#0d141b] dark:text-white">Riwayat Transaksi</h3>

                            <div className="space-y-4">
                                {transactions.length === 0 ? (
                                    <p className="text-center text-slate-500 py-4">Belum ada transaksi</p>
                                ) : (
                                    transactions.map((trx) => (
                                        <div key={trx.id} className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 last:border-0 pb-4 last:pb-0">
                                            <div className="flex items-center gap-4">
                                                <div className={`flex size-10 items-center justify-center rounded-full ${trx.type === 'credit'
                                                    ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/20'
                                                    : 'bg-red-100 text-red-600 dark:bg-red-900/20'
                                                    }`}>
                                                    <Icon name={trx.type === 'credit' ? 'arrow_downward' : 'arrow_upward'} size={20} />
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-[#0d141b] dark:text-white">{trx.title}</h4>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400">{trx.date}</p>
                                                </div>
                                            </div>
                                            <span className={`font-bold ${trx.type === 'credit' ? 'text-emerald-600' : 'text-[#0d141b] dark:text-white'
                                                }`}>
                                                {trx.type === 'credit' ? '+' : '-'}Rp {Math.abs(trx.amount).toLocaleString('id-ID')}
                                            </span>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />

            {/* Top Up Modal */}
            {showTopUpModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#1a2634] p-6 shadow-xl">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-bold text-[#0d141b] dark:text-white">Top Up Saldo</h3>
                            <button
                                onClick={() => setShowTopUpModal(false)}
                                className="text-slate-400 hover:text-slate-600"
                            >
                                <Icon name="close" size={24} />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2 block">Pilih Nominal</label>
                                <div className="grid grid-cols-3 gap-2">
                                    {topUpOptions.map(amount => (
                                        <button
                                            key={amount}
                                            onClick={() => setTopUpAmount(amount.toString())}
                                            className={`rounded-lg border py-3 text-sm font-bold transition-colors ${topUpAmount === amount.toString()
                                                    ? 'border-primary bg-primary/10 text-primary'
                                                    : 'border-slate-200 dark:border-slate-700 hover:border-primary text-[#0d141b] dark:text-white'
                                                }`}
                                        >
                                            Rp {amount.toLocaleString('id-ID')}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2 block">Atau Masukkan Nominal</label>
                                <input
                                    type="number"
                                    value={topUpAmount}
                                    onChange={(e) => setTopUpAmount(e.target.value)}
                                    placeholder="Masukkan nominal"
                                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0d1117] px-4 py-3 text-[#0d141b] dark:text-white outline-none focus:ring-2 focus:ring-primary/20"
                                />
                            </div>

                            <button
                                onClick={handleTopUp}
                                disabled={!topUpAmount || parseInt(topUpAmount) <= 0}
                                className="w-full rounded-xl bg-primary py-4 font-bold text-white hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Top Up Sekarang
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Add Card Modal */}
            {showAddCardModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#1a2634] p-6 shadow-xl">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-bold text-[#0d141b] dark:text-white">Tambah Kartu Baru</h3>
                            <button
                                onClick={() => setShowAddCardModal(false)}
                                className="text-slate-400 hover:text-slate-600"
                            >
                                <Icon name="close" size={24} />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2 block">Nomor Kartu</label>
                                <input
                                    type="text"
                                    value={newCard.number}
                                    onChange={(e) => setNewCard(prev => ({ ...prev, number: e.target.value.replace(/\D/g, '').slice(0, 16) }))}
                                    placeholder="1234 5678 9012 3456"
                                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0d1117] px-4 py-3 text-[#0d141b] dark:text-white outline-none focus:ring-2 focus:ring-primary/20"
                                />
                            </div>

                            <div>
                                <label className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2 block">Nama di Kartu</label>
                                <input
                                    type="text"
                                    value={newCard.name}
                                    onChange={(e) => setNewCard(prev => ({ ...prev, name: e.target.value }))}
                                    placeholder="JOHN DOE"
                                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0d1117] px-4 py-3 text-[#0d141b] dark:text-white outline-none focus:ring-2 focus:ring-primary/20"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2 block">Masa Berlaku</label>
                                    <input
                                        type="text"
                                        value={newCard.expiry}
                                        onChange={(e) => setNewCard(prev => ({ ...prev, expiry: e.target.value }))}
                                        placeholder="MM/YY"
                                        className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0d1117] px-4 py-3 text-[#0d141b] dark:text-white outline-none focus:ring-2 focus:ring-primary/20"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2 block">CVV</label>
                                    <input
                                        type="password"
                                        value={newCard.cvv}
                                        onChange={(e) => setNewCard(prev => ({ ...prev, cvv: e.target.value.slice(0, 3) }))}
                                        placeholder="***"
                                        className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0d1117] px-4 py-3 text-[#0d141b] dark:text-white outline-none focus:ring-2 focus:ring-primary/20"
                                    />
                                </div>
                            </div>

                            <button
                                onClick={handleAddCard}
                                disabled={!newCard.number || !newCard.name || !newCard.expiry || !newCard.cvv}
                                className="w-full rounded-xl bg-primary py-4 font-bold text-white hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Simpan Kartu
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MedicalWallet;
