
import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';

const PrescriptionPanel = () => {
    const medicines = [
        { name: "Paracetamol 500mg", dose: "3x1 sesudah makan", qty: "1 Strip", price: 15000 },
        { name: "Vitamin C 500mg", dose: "1x1 sesudah makan", qty: "1 Botol", price: 45000 },
        { name: "Obat Batuk Syrup", dose: "3x1 sendok takar", qty: "1 Botol", price: 32000 },
    ];

    const totalPrice = medicines.reduce((acc, item) => acc + item.price, 0);

    return (
        <div className="sticky top-24 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2634] p-6 shadow-sm">
            <h3 className="mb-4 text-lg font-bold text-[#0d141b] dark:text-white">Resep Digital</h3>

            <div className="space-y-4 mb-6">
                {medicines.map((med, idx) => (
                    <div key={idx} className="flex justify-between items-start pb-4 border-b border-slate-100 dark:border-slate-700 last:border-0 last:pb-0">
                        <div>
                            <p className="font-bold text-[#0d141b] dark:text-white">{med.name}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">{med.dose}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Qty: {med.qty}</p>
                        </div>
                        <span className="font-medium text-[#0d141b] dark:text-white">Rp {med.price.toLocaleString('id-ID')}</span>
                    </div>
                ))}
            </div>

            <div className="flex justify-between items-center mb-6 pt-4 border-t border-slate-200 dark:border-slate-700">
                <span className="font-bold text-[#0d141b] dark:text-white">Total Obat</span>
                <span className="text-xl font-bold text-primary">Rp {totalPrice.toLocaleString('id-ID')}</span>
            </div>

            <Link to="/tebus-obat" className="mb-3 block w-full text-center rounded-xl bg-primary py-3 font-bold text-white hover:bg-primary-dark transition-colors shadow-lg shadow-blue-500/30">
                Tebus Obat Sekarang
            </Link>

            <button className="w-full rounded-xl border border-primary py-3 font-bold text-primary hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors">
                Unduh Resep PDF
            </button>
        </div>
    );
};

export default PrescriptionPanel;
