
import React from 'react';
import Icon from '../ui/Icon';

const WalletBalanceCard = () => {
    return (
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white shadow-lg">
            <div className="relative z-10 flex flex-col justify-between h-full gap-6">
                <div>
                    <p className="text-sm font-medium text-blue-100 mb-1">Saldo Dompet Sehat</p>
                    <h2 className="text-3xl font-bold">Rp 1.500.000</h2>
                </div>

                <div className="flex gap-4">
                    <button className="flex items-center gap-2 rounded-lg bg-white/20 px-4 py-2 text-sm font-bold backdrop-blur-sm hover:bg-white/30 transition-colors">
                        <Icon name="add" size={20} />
                        Top Up
                    </button>
                    <button className="flex items-center gap-2 rounded-lg bg-white/20 px-4 py-2 text-sm font-bold backdrop-blur-sm hover:bg-white/30 transition-colors">
                        <Icon name="history" size={20} />
                        Riwayat
                    </button>
                </div>
            </div>

            {/* Decorative background */}
            <div className="absolute -right-4 -top-4 size-32 rounded-full bg-white/10 blur-2xl"></div>
            <div className="absolute -bottom-8 -left-8 size-40 rounded-full bg-blue-400/20 blur-3xl"></div>
        </div>
    );
};

export default WalletBalanceCard;
