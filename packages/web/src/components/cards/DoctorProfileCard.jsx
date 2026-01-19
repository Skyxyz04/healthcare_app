
import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';

const DoctorProfileCard = ({ doctor }) => {
    // Handle both old and new API field names with fallbacks
    const specialty = doctor.specialization || doctor.specialty || 'Dokter Umum';
    const price = doctor.consultationFee || doctor.price || 0;
    const reviews = doctor.reviewCount || doctor.reviews || 0;
    const experience = doctor.experience || 5;
    const isOnline = doctor.isAvailable || doctor.isOnline;

    return (
        <div className="sticky top-24 h-fit rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2634] p-6 shadow-sm">
            <div className="flex flex-col items-center">
                <div className="relative mb-4">
                    <img
                        src={doctor.image || 'https://via.placeholder.com/128'}
                        alt={doctor.name}
                        className="size-32 rounded-full object-cover border-4 border-slate-100 dark:border-slate-700"
                    />
                    {isOnline && (
                        <div className="absolute bottom-1 right-1 size-6 rounded-full border-4 border-white dark:border-[#1a2634] bg-emerald-500"></div>
                    )}
                </div>

                <h2 className="text-xl font-bold text-[#0d141b] dark:text-white text-center">{doctor.name}</h2>
                <p className="text-slate-500 dark:text-slate-400 text-center">{specialty}</p>

                <div className="mt-4 flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-700 px-3 py-1">
                    <Icon name="work" size={16} className="text-primary" />
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200">{experience} Tahun Pengalaman</span>
                </div>

                <div className="mt-6 flex w-full justify-between border-t border-slate-100 dark:border-slate-700 pt-4 text-center">
                    <div>
                        <span className="block text-lg font-bold text-[#0d141b] dark:text-white">{doctor.rating || '0'}</span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">Rating</span>
                    </div>
                    <div className="h-full w-px bg-slate-200 dark:bg-slate-700"></div>
                    <div>
                        <span className="block text-lg font-bold text-[#0d141b] dark:text-white">{reviews}</span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">Ulasan</span>
                    </div>
                    <div className="h-full w-px bg-slate-200 dark:bg-slate-700"></div>
                    <div>
                        <span className="block text-lg font-bold text-[#0d141b] dark:text-white">{doctor.patients || "100+"}</span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">Pasien</span>
                    </div>
                </div>

                <div className="mt-6 w-full space-y-3">
                    <Link to={`/payment?doctor=${doctor.id}&type=online`} className="block w-full rounded-xl bg-primary py-3 font-bold text-white text-center hover:bg-primary-dark transition-colors shadow-lg shadow-blue-500/30">
                        Chat Sekarang (Rp {price.toLocaleString('id-ID')})
                    </Link>
                    <Link to={`/payment?doctor=${doctor.id}&type=offline`} className="block w-full rounded-xl border border-primary py-3 font-bold text-primary text-center hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors">
                        Buat Janji RS
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default DoctorProfileCard;

