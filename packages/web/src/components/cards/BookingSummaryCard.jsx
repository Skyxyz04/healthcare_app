
import React from 'react';
import { useSearchParams } from 'react-router-dom';
import Icon from '../ui/Icon';
import { useDoctor } from '../../hooks';
import { mockDoctors } from '../../utils/mockData';

const BookingSummaryCard = () => {
    const [searchParams] = useSearchParams();
    const doctorId = searchParams.get('doctor');
    const appointmentType = searchParams.get('type') || 'online';

    // Fetch doctor from API
    const { data: apiDoctor } = useDoctor(doctorId);

    // Fallback to mock data
    const fallbackDoctor = mockDoctors.find(d => d.id === parseInt(doctorId)) || mockDoctors[0];
    const doctor = apiDoctor || fallbackDoctor;

    const isOffline = appointmentType === 'offline';
    const hospitalName = doctor.hospital?.name || doctor.hospital || 'RS Tidak Diketahui';

    return (
        <div className="mb-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2634] p-5">
            <h3 className="mb-4 text-lg font-bold text-[#0d141b] dark:text-white">Detail Pesanan</h3>

            <div className="flex gap-4">
                <img
                    src={doctor.image || 'https://via.placeholder.com/64'}
                    alt={doctor.name}
                    className="size-16 rounded-lg object-cover"
                />

                <div className="flex-1">
                    <h4 className="font-bold text-[#0d141b] dark:text-white">{doctor.name}</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        {doctor.specialty || doctor.specialization || 'Dokter Umum'}
                    </p>
                    <div className="mt-2 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                        <Icon name={isOffline ? 'location_on' : 'videocam'} size={16} />
                        <span>{isOffline ? `Tatap Muka - ${hospitalName}` : 'Konsultasi Online'}</span>
                    </div>
                </div>
            </div>

            {/* Appointment Type Badge */}
            <div className={`mt-4 p-3 rounded-lg ${isOffline ? 'bg-purple-50 dark:bg-purple-900/20' : 'bg-blue-50 dark:bg-blue-900/20'}`}>
                <div className="flex items-center gap-2">
                    <Icon
                        name={isOffline ? 'local_hospital' : 'chat'}
                        size={18}
                        className={isOffline ? 'text-purple-600' : 'text-blue-600'}
                    />
                    <span className={`text-sm font-medium ${isOffline ? 'text-purple-700 dark:text-purple-300' : 'text-blue-700 dark:text-blue-300'}`}>
                        {isOffline ? 'Janji Temu di Rumah Sakit' : 'Chat dengan Dokter'}
                    </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {isOffline
                        ? 'Anda akan mendapat jadwal untuk berkonsultasi langsung di rumah sakit'
                        : 'Konsultasi langsung via chat setelah pembayaran dikonfirmasi'}
                </p>
            </div>
        </div>
    );
};

export default BookingSummaryCard;
