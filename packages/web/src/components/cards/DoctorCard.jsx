
import React from 'react';
import Icon from '../ui/Icon';
import { Link, useNavigate } from 'react-router-dom';

const DoctorCard = ({ doctor }) => {
    const navigate = useNavigate();

    // Handle both old and new API field names
    const specialty = doctor.specialization || doctor.specialty || 'Dokter Umum';
    const price = doctor.consultationFee || doctor.price || 0;
    const reviews = doctor.reviewCount || doctor.reviews || 0;
    const isOnline = doctor.isAvailable || doctor.isOnline;

    const handleCardClick = (e) => {
        // Only navigate if not clicking on the button
        if (!e.target.closest('a')) {
            navigate(`/doctor/${doctor.id}`);
        }
    };

    return (
        <div
            onClick={handleCardClick}
            className="cursor-pointer group flex min-w-[280px] flex-col rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1a2634] p-4 hover:border-primary/50 hover:shadow-md transition-all"
        >
            <div className="flex gap-4">
                <div className="relative">
                    <img
                        src={doctor.image || 'https://via.placeholder.com/64'}
                        alt={doctor.name}
                        className="size-16 rounded-lg object-cover"
                    />
                    {isOnline && (
                        <div className="absolute -bottom-1 -right-1 rounded-full border-2 border-white dark:border-[#1a2634] bg-emerald-500 p-1"></div>
                    )}
                </div>
                <div className="flex flex-col justify-center">
                    <h3 className="font-bold text-[#0d141b] dark:text-white group-hover:text-primary transition-colors">
                        {doctor.name}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{specialty}</p>
                    <div className="mt-1 flex items-center gap-1">
                        <Icon name="star" size={16} filled className="text-amber-500" />
                        <span className="text-xs font-bold text-[#0d141b] dark:text-white">{doctor.rating || '0'}</span>
                        <span className="text-xs text-slate-400">({reviews})</span>
                    </div>
                </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-100 dark:border-slate-700 pt-3">
                <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                    <Icon name="location_on" size={16} />
                    <span className="text-xs">{doctor.distance || doctor.hospitalName || 'Nearby'}</span>
                </div>
                <span className="font-bold text-primary dark:text-blue-400">
                    Rp {price.toLocaleString('id-ID')}
                </span>
            </div>

            <Link
                to={`/payment?doctor=${doctor.id}`}
                onClick={(e) => e.stopPropagation()}
                className="mt-3 w-full block text-center rounded-lg bg-slate-50 dark:bg-slate-800 py-2 text-sm font-bold text-primary dark:text-blue-400 hover:bg-primary hover:text-white dark:hover:bg-primary dark:hover:text-white transition-all"
            >
                Buat Janji
            </Link>
        </div>
    );
};

export default DoctorCard;

