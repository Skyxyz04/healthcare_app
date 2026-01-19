
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../ui/Icon';
import { useCart } from '../../contexts/CartContext';

const Header = () => {
    const location = useLocation();
    const isActive = (path) => location.pathname === path;
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { itemCount } = useCart();

    const navLinks = [
        { name: "Beranda", path: "/" },
        { name: "Cari Dokter", path: "/search" },
        { name: "Rumah Sakit", path: "/hospitals" },
        { name: "Apotek", path: "/pharmacy" },
        { name: "Dompet", path: "/wallet" },
    ];

    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101922]">
            <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Logo & Mobile Menu Button */}
                <div className="flex items-center gap-4">
                    <button
                        className="flex lg:hidden text-slate-600 dark:text-slate-300"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        <Icon name="menu" />
                    </button>
                    <Link to="/" className="flex items-center gap-2">
                        <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-white">
                            <Icon name="local_hospital" size={20} filled />
                        </div>
                        <span className="text-xl font-bold text-[#0d141b] dark:text-white">Anugerah Sehat</span>
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`text-sm font-medium transition-colors ${isActive(link.path)
                                ? "text-primary"
                                : "text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary"
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                {/* Right Side Actions */}
                <div className="flex items-center gap-3 sm:gap-4">
                    <div className="hidden sm:flex relative">
                        <input
                            type="text"
                            placeholder="Cari obat, dokter..."
                            className="h-10 w-64 rounded-full bg-slate-100 dark:bg-[#1a2634] px-4 pl-10 text-sm outline-none focus:ring-2 focus:ring-primary/20 dark:text-white"
                        />
                        <Icon name="search" className="absolute left-3 top-2.5 text-slate-400" size={20} />
                    </div>

                    {/* Cart Icon */}
                    <Link to="/cart" className="relative text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors">
                        <Icon name="shopping_cart" />
                        {itemCount > 0 && (
                            <span className="absolute -right-1 -top-1 size-5 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center border-2 border-white dark:border-[#101922]">
                                {itemCount > 9 ? '9+' : itemCount}
                            </span>
                        )}
                    </Link>

                    <Link to="/notifications" className="relative text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors">
                        <Icon name="notifications" />
                        <span className="absolute right-0 top-0 size-2 rounded-full bg-red-500 border-2 border-white dark:border-[#101922]"></span>
                    </Link>

                    <Link to="/profile" className="flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-700 p-1 pr-3 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                        <img
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAV-SVI3TZVTBuSdLIdvytDcHczrkVLAsJuPI7F-A8PapaY3NBDOKVbX1POgX5U-TkcJJlrdgnVcTg8bbsSL-iQFcQSHanNPZxo99u-eNjRZqBnRhKgofHnyAeUttU0wWm5reeANg2ojOfjisG04-XnCivPuhynBTCE2aKTiBMJn5VRqY_mY-9e8RIPAeHd2BILhHU5jq-QW0q1UgiLc-hF78UN2-RyqtZzPv0CHUZ_vCDkEq7kT18VDLLgsdFvctIKSJ0Aao54zkE"
                            alt="Profile"
                            className="size-8 rounded-full object-cover"
                        />
                        <span className="hidden sm:block text-sm font-medium text-[#0d141b] dark:text-white"></span>
                        <Icon name="chevron_right" size={16} className="text-slate-400" />
                    </Link>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101922] p-4">
                    <div className="flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`text-base font-medium ${isActive(link.path) ? "text-primary" : "text-slate-600 dark:text-slate-300"
                                    }`}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
