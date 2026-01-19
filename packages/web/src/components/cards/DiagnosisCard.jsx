
import React from 'react';
import Icon from '../ui/Icon';

const DiagnosisCard = () => {
    return (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2634] p-6 shadow-sm">
            <div className="mb-6 flex items-start gap-4">
                <div className="flex size-12 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-900/20 text-primary">
                    <Icon name="medical_services" size={28} />
                </div>
                <div>
                    <h3 className="text-lg font-bold text-[#0d141b] dark:text-white">Diagnosis Medis</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Dr. Andi Wijaya • 12 Okt 2023</p>
                </div>
            </div>

            <div className="mb-6">
                <h4 className="mb-2 text-sm font-bold text-slate-500 dark:text-slate-400">DIAGNOSA UTAMA</h4>
                <p className="text-lg font-bold text-[#0d141b] dark:text-white">Infeksi Saluran Pernapasan Akut (ISPA)</p>
                <p className="mt-1 text-slate-600 dark:text-slate-300">
                    Gejala demam ringan dan batuk kering mengindikasikan infeksi virus ringan pada saluran pernapasan.
                </p>
            </div>

            <div className="mb-6">
                <h4 className="mb-2 text-sm font-bold text-slate-500 dark:text-slate-400">CATATAN DOKTER</h4>
                <ul className="list-inside list-disc space-y-1 text-slate-600 dark:text-slate-300">
                    <li>Istirahat yang cukup (7-8 jam per hari)</li>
                    <li>Perbanyak minum air putih hangat</li>
                    <li>Hindari makanan berminyak / gorengan</li>
                    <li>Minum obat sesuai resep</li>
                </ul>
            </div>

            <div className="flex gap-3">
                <button className="flex-1 rounded-lg border border-slate-200 dark:border-slate-700 py-2.5 text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <div className="flex items-center justify-center gap-2">
                        <Icon name="download" size={18} />
                        Unduh Resume
                    </div>
                </button>
            </div>
        </div>
    );
};

export default DiagnosisCard;
