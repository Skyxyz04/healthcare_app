
import React from 'react';
import Icon from '../ui/Icon';

const FilterSidebar = ({
    selectedSpecializations = [],
    onSpecializationChange,
    priceRange = 200000,
    onPriceChange,
    selectedRating = 0,
    onRatingChange,
    onReset
}) => {
    const specializations = ["Dokter Umum", "Dokter Gigi", "Spesialis Anak", "Spesialis Kulit", "Penyakit Dalam"];

    const handleSpecializationToggle = (spec) => {
        if (onSpecializationChange) {
            if (selectedSpecializations.includes(spec)) {
                onSpecializationChange(selectedSpecializations.filter(s => s !== spec));
            } else {
                onSpecializationChange([...selectedSpecializations, spec]);
            }
        }
    };

    const handleReset = () => {
        if (onReset) {
            onReset();
        }
    };

    return (
        <aside className="h-fit w-full space-y-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2634] p-5 lg:w-72">
            <div className="flex items-center justify-between">
                <h3 className="font-bold text-[#0d141b] dark:text-white">Filter</h3>
                <button
                    onClick={handleReset}
                    className="text-sm font-bold text-primary hover:underline"
                >
                    Reset
                </button>
            </div>

            {/* Specialization Filter */}
            <div>
                <h4 className="mb-3 text-sm font-bold text-[#0d141b] dark:text-white">Spesialisasi</h4>
                <div className="space-y-2">
                    {specializations.map((spec) => (
                        <label key={spec} className="flex items-center gap-3 cursor-pointer group">
                            <div className="relative flex items-center">
                                <input
                                    type="checkbox"
                                    checked={selectedSpecializations.includes(spec)}
                                    onChange={() => handleSpecializationToggle(spec)}
                                    className="peer size-4 appearance-none rounded border border-slate-300 dark:border-slate-600 checked:bg-primary checked:border-primary"
                                />
                                <Icon name="check" size={12} className="absolute inset-0 m-auto hidden text-white peer-checked:block pointer-events-none" />
                            </div>
                            <span className="text-sm text-slate-600 dark:text-slate-300 group-hover:text-primary transition-colors">{spec}</span>
                        </label>
                    ))}
                </div>
            </div>

            {/* Price Filter */}
            <div>
                <h4 className="mb-3 text-sm font-bold text-[#0d141b] dark:text-white">Harga Konsultasi</h4>
                <input
                    type="range"
                    min="20000"
                    max="200000"
                    step="10000"
                    value={priceRange}
                    onChange={(e) => onPriceChange && onPriceChange(parseInt(e.target.value))}
                    className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 dark:bg-slate-700 accent-primary"
                />
                <div className="mt-2 flex justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>Rp 20rb</span>
                    <span className="font-bold text-primary">Rp {parseInt(priceRange).toLocaleString('id-ID')}</span>
                </div>
            </div>

            {/* Rating Filter */}
            <div>
                <h4 className="mb-3 text-sm font-bold text-[#0d141b] dark:text-white">Rating</h4>
                <div className="space-y-2">
                    {[4, 3, 2, 1].map((rating) => (
                        <label key={rating} className="flex items-center gap-3 cursor-pointer group">
                            <div className="relative flex items-center">
                                <input
                                    type="radio"
                                    name="rating"
                                    checked={selectedRating === rating}
                                    onChange={() => onRatingChange && onRatingChange(rating)}
                                    className="peer size-4 appearance-none rounded-full border border-slate-300 dark:border-slate-600 checked:border-primary checked:border-4"
                                />
                            </div>
                            <div className="flex items-center gap-1">
                                <div className="flex text-amber-500">
                                    {[...Array(5)].map((_, i) => (
                                        <Icon key={i} name="star" size={16} filled={i < rating} className={i >= rating ? "text-slate-300 dark:text-slate-600" : ""} />
                                    ))}
                                </div>
                                <span className="text-sm text-slate-600 dark:text-slate-300">& Up</span>
                            </div>
                        </label>
                    ))}
                </div>
            </div>
        </aside>
    );
};

export default FilterSidebar;
