
import React, { useState } from 'react';
import Icon from '../ui/Icon';

const PaymentMethodSelection = () => {
    const [selectedMethod, setSelectedMethod] = useState('bca');

    const paymentMethods = [
        { id: 'bca', name: 'BCA Virtual Account', icon: 'account_balance' },
        { id: 'mandiri', name: 'Mandiri Virtual Account', icon: 'account_balance' },
        { id: 'gopay', name: 'GoPay', icon: 'account_balance_wallet' },
        { id: 'ovo', name: 'OVO', icon: 'account_balance_wallet' },
        { id: 'cc', name: 'Kartu Kredit', icon: 'credit_card' },
    ];

    return (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2634] p-5">
            <h3 className="mb-4 text-lg font-bold text-[#0d141b] dark:text-white">Metode Pembayaran</h3>

            <div className="space-y-3">
                {paymentMethods.map((method) => (
                    <label
                        key={method.id}
                        className={`flex cursor-pointer items-center justify-between rounded-lg border p-4 transition-all ${selectedMethod === method.id
                                ? "border-primary bg-blue-50 dark:bg-blue-900/20"
                                : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600"
                            }`}
                    >
                        <div className="flex items-center gap-3">
                            <div className={`flex size-10 items-center justify-center rounded-full ${selectedMethod === method.id ? "bg-white text-primary" : "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400"
                                }`}>
                                <Icon name={method.icon} size={20} />
                            </div>
                            <span className={`font-medium ${selectedMethod === method.id ? "text-primary font-bold" : "text-[#0d141b] dark:text-white"
                                }`}>
                                {method.name}
                            </span>
                        </div>

                        <div className="relative flex items-center">
                            <input
                                type="radio"
                                name="payment_method"
                                value={method.id}
                                checked={selectedMethod === method.id}
                                onChange={() => setSelectedMethod(method.id)}
                                className="peer size-5 appearance-none rounded-full border border-slate-300 dark:border-slate-500 checked:border-primary checked:border-4 transition-all"
                            />
                        </div>
                    </label>
                ))}
            </div>
        </div>
    );
};

export default PaymentMethodSelection;
