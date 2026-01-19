function Navbar() {
    return (
        <div className="w-full bg-background-light dark:bg-background-dark border-b border-[#e7edf3] dark:border-slate-800">
            <div className="px-4 md:px-10 lg:px-40 flex justify-center">
                <div className="flex w-full max-w-[1200px] items-center justify-between py-3">
                    <div className="flex items-center gap-4">
                        <div className="size-8 text-primary">
                            <svg className="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                <path clipRule="evenodd" d="M24 4H6V17.3333V30.6667H24V44H42V30.6667V17.3333H24V4Z" fill="currentColor" fillRule="evenodd"></path>
                            </svg>
                        </div>
                        <h2 className="text-xl font-bold leading-tight tracking-[-0.015em] dark:text-white">HealthApp</h2>
                    </div>
                    <div className="flex items-center gap-4 md:gap-8">
                        <div className="hidden md:flex items-center gap-6 md:gap-9">
                            <a className="text-sm font-medium leading-normal hover:text-primary dark:text-slate-300 dark:hover:text-primary transition-colors" href="#">Tentang Kami</a>
                            <a className="text-sm font-medium leading-normal hover:text-primary dark:text-slate-300 dark:hover:text-primary transition-colors" href="#">Masuk</a>
                        </div>
                        <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary hover:bg-blue-600 text-white text-sm font-bold leading-normal tracking-[0.015em] transition-colors">
                            <span className="truncate">Daftar</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar
