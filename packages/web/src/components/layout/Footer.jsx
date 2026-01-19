
import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';

const Footer = () => {
    return (
        <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101922] py-8 sm:py-12">
            <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Brand */}
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2">
                            <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-white">
                                <Icon name="local_hospital" size={20} filled />
                            </div>
                            <span className="text-xl font-bold text-[#0d141b] dark:text-white">HealthApp</span>
                        </div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            Solusi kesehatan terpercaya untuk Anda dan keluarga. Konsultasi dokter, beli obat, dan cek lab dalam satu aplikasi.
                        </p>
                    </div>

                    {/* Links 1 */}
                    <div className="flex flex-col gap-3">
                        <h4 className="font-bold text-[#0d141b] dark:text-white">Layanan</h4>
                        <Link to="/search" className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary">Chat Dokter</Link>
                        <Link to="/pharmacy" className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary">Toko Kesehatan</Link>
                        <Link to="/hospitals" className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary">Buat Janji RS</Link>
                        <Link to="/lab" className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary">Lab & Tes</Link>
                        <Link to="/articles" className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary">Artikel Kesehatan</Link>
                    </div>

                    {/* Links 2 */}
                    <div className="flex flex-col gap-3">
                        <h4 className="font-bold text-[#0d141b] dark:text-white">Perusahaan</h4>
                        <Link to="#" className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary">Tentang Kami</Link>
                        <Link to="#" className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary">Karir</Link>
                        <Link to="#" className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary">Kebijakan Privasi</Link>
                    </div>

                    {/* Contact */}
                    <div className="flex flex-col gap-3">
                        <h4 className="font-bold text-[#0d141b] dark:text-white">Hubungi Kami</h4>
                        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                            <Icon name="email" size={18} />
                            <span>help@anugerahapp.id</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                            <Icon name="call" size={18} />
                            <span>+62 21 555 1234</span>
                        </div>
                    </div>
                </div>

                <div className="mt-8 border-t border-slate-100 dark:border-slate-800 pt-8 text-center text-sm text-slate-400">
                    &copy; {new Date().getFullYear()} Anugerah Sehat. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
