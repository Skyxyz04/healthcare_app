
import React from 'react';
import Icon from '../ui/Icon';
import { Link } from 'react-router-dom';

const ConsultationHeader = () => {
    return (
        <header className="sticky top-0 z-50 flex h-16 w-full items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101922] px-4 shadow-sm">
            <div className="flex items-center gap-4">
                <Link to="/" className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200">
                    <Icon name="arrow_back" size={24} />
                </Link>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <img
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAV-SVI3TZVTBuSdLIdvytDcHczrkVLAsJuPI7F-A8PapaY3NBDOKVbX1POgX5U-TkcJJlrdgnVcTg8bbsSL-iQFcQSHanNPZxo99u-eNjRZqBnRhKgofHnyAeUttU0wWm5reeANg2ojOfjisG04-XnCivPuhynBTCE2aKTiBMJn5VRqY_mY-9e8RIPAeHd2BILhHU5jq-QW0q1UgiLc-hF78UN2-RyqtZzPv0CHUZ_vCDkEq7kT18VDLLgsdFvctIKSJ0Aao54zkE"
                            alt="Doctor"
                            className="size-10 rounded-full object-cover"
                        />
                        <div className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-white dark:border-[#101922] bg-emerald-500"></div>
                    </div>
                    <div>
                        <h2 className="text-sm font-bold text-[#0d141b] dark:text-white">dr. Andi Wijaya</h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Dokter Umum</p>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 rounded-lg bg-red-50 dark:bg-red-900/20 px-3 py-1.5 text-red-600 dark:text-red-400">
                    <Icon name="timer" size={18} />
                    <span className="text-sm font-bold">14:52</span>
                </div>
                <Link to="/summary/1" className="flex items-center gap-2 rounded-lg bg-red-600 hover:bg-red-700 px-4 py-1.5 text-white transition-colors">
                    <Icon name="call_end" size={18} />
                    <span className="text-sm font-bold hidden sm:inline">Akhiri Konsultasi</span>
                </Link>
            </div>
        </header>
    );
};

export default ConsultationHeader;
