
import React from 'react';
import Icon from '../ui/Icon';

const TransactionHistory = ({ transactions }) => {
    return (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2634] p-6 shadow-sm">
            <h3 className="mb-6 text-lg font-bold text-[#0d141b] dark:text-white">Riwayat Transaksi</h3>

            <div className="space-y-4">
                {transactions.map((trx) => (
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
                            {trx.type === 'credit' ? '+' : ''}Rp {Math.abs(trx.amount).toLocaleString('id-ID')}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TransactionHistory;
