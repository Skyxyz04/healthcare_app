
import React from 'react';
import Icon from '../ui/Icon';

const PatientReviews = ({ reviews }) => {
    return (
        <div className="space-y-6">
            <h3 className="text-lg font-bold text-[#0d141b] dark:text-white">Ulasan Pasien</h3>

            <div className="space-y-4">
                {reviews?.map((review) => (
                    <div key={review.id} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2634] p-5">
                        <div className="mb-2 flex items-center justify-between">
                            <span className="font-bold text-[#0d141b] dark:text-white">{review.user}</span>
                            <span className="text-xs text-slate-500 dark:text-slate-400">{review.date}</span>
                        </div>
                        <div className="mb-2 flex text-amber-500">
                            {[...Array(5)].map((_, i) => (
                                <Icon key={i} name="star" size={16} filled={i < review.rating} className={i >= review.rating ? "text-slate-300 dark:text-slate-600" : ""} />
                            ))}
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-300">"{review.comment}"</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PatientReviews;
