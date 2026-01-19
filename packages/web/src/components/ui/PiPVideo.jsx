
import React, { useState } from 'react';
import Icon from '../ui/Icon';

const PiPVideo = () => {
    const [isExpanded, setIsExpanded] = useState(false);

    // If expanded, it covers more area, otherwise it's a small pip
    // For simplicity, we'll just toggle a larger size or strict PIP

    return (
        <div
            className={`fixed z-40 overflow-hidden rounded-xl border border-slate-700 bg-slate-900 shadow-2xl transition-all duration-300 ease-in-out
            ${isExpanded
                    ? "bottom-20 right-4 h-64 w-48 sm:h-80 sm:w-60"
                    : "bottom-20 right-4 h-40 w-28 sm:bottom-24 sm:right-8 sm:h-48 sm:w-32"
                }`}
        >
            <img
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2070&auto=format&fit=crop"
                alt="Video Call"
                className="h-full w-full object-cover opacity-80"
            />

            <div className="absolute inset-0 flex items-center justify-center">
                {/* Simulated video controls overlay */}
            </div>

            <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-2">
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="rounded-full bg-black/50 p-1 text-white hover:bg-black/70 backdrop-blur-sm"
                >
                    <Icon name={isExpanded ? "close_fullscreen" : "open_in_full"} size={16} />
                </button>
                <button className="rounded-full bg-red-600 p-1 text-white hover:bg-red-700">
                    <Icon name="call_end" size={16} />
                </button>
            </div>

            {/* Self view pip */}
            <div className="absolute right-2 top-2 h-16 w-12 rounded-lg bg-slate-800 border border-slate-600 overflow-hidden">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAV-SVI3TZVTBuSdLIdvytDcHczrkVLAsJuPI7F-A8PapaY3NBDOKVbX1POgX5U-TkcJJlrdgnVcTg8bbsSL-iQFcQSHanNPZxo99u-eNjRZqBnRhKgofHnyAeUttU0wWm5reeANg2ojOfjisG04-XnCivPuhynBTCE2aKTiBMJn5VRqY_mY-9e8RIPAeHd2BILhHU5jq-QW0q1UgiLc-hF78UN2-RyqtZzPv0CHUZ_vCDkEq7kT18VDLLgsdFvctIKSJ0Aao54zkE" className="w-full h-full object-cover" />
            </div>
        </div>
    );
};

export default PiPVideo;
