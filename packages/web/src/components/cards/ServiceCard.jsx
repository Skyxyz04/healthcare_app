
import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';

const ServiceCard = ({ service }) => {
    const { title, subtitle, icon, color, bg, hoverBg, hoverText, href } = service;

    return (
        <Link to={href || '#'} className="group flex flex-col gap-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1a2634] p-5 hover:border-primary/50 hover:shadow-md transition-all cursor-pointer">
            <div className={`size-12 rounded-full ${bg} ${color} flex items-center justify-center ${hoverBg} ${hoverText} transition-colors`}>
                <Icon name={icon} size={28} />
            </div>
            <div className="flex flex-col">
                <h3 className="text-[#0d141b] dark:text-white text-lg font-bold">{title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm">{subtitle}</p>
            </div>
        </Link>
    );
};

export default ServiceCard;
