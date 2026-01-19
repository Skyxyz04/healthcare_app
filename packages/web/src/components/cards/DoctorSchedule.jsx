
import React from 'react';
import Icon from '../ui/Icon';

const DoctorSchedule = ({ schedule, hospital }) => {
    return (
        <div className="space-y-6">
            <h3 className="text-lg font-bold text-[#0d141b] dark:text-white">Jadwal Praktik</h3>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2634] p-5">
                <div className="mb-4 flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-900/20 text-primary">
                        <Icon name="local_hospital" size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold text-[#0d141b] dark:text-white">{hospital}</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Jakarta Selatan</p>
                    </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {schedule?.map((slot, index) => (
                        <div key={index} className="rounded-lg border border-slate-100 dark:border-slate-700 p-3">
                            <span className="block text-sm font-bold text-[#0d141b] dark:text-white mb-2">{slot.day}</span>
                            <div className="space-y-1">
                                {slot.times.map((time, idx) => (
                                    <div key={idx} className="inline-block rounded bg-slate-100 dark:bg-slate-700 px-2 py-1 text-xs text-slate-600 dark:text-slate-300 mr-2">
                                        {time}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DoctorSchedule;
