const footerLinks = [
    { label: 'Kebijakan Privasi', href: '#' },
    { label: 'Syarat & Ketentuan', href: '#' },
    { label: 'Bantuan', href: '#' },
    { label: 'Blog', href: '#' }
]

const socialIcons = [
    { icon: 'public', href: '#' },
    { icon: 'chat_bubble', href: '#' },
    { icon: 'share', href: '#' }
]

function Footer() {
    return (
        <div className="w-full bg-background-light dark:bg-background-dark border-t border-[#e7edf3] dark:border-slate-800 mt-auto">
            <div className="px-4 md:px-10 lg:px-40 flex justify-center py-5">
                <div className="flex flex-col w-full max-w-[1200px]">
                    <footer className="flex flex-col gap-8 py-10 text-center">
                        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
                            {footerLinks.map((link, index) => (
                                <a
                                    key={index}
                                    className="text-[#4c739a] dark:text-slate-400 hover:text-primary dark:hover:text-primary text-sm font-medium transition-colors"
                                    href={link.href}
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>
                        <div className="flex justify-center gap-6">
                            {socialIcons.map((social, index) => (
                                <a
                                    key={index}
                                    className="text-[#4c739a] dark:text-slate-500 hover:text-primary dark:hover:text-primary transition-colors"
                                    href={social.href}
                                >
                                    <span className="material-symbols-outlined text-[24px]">{social.icon}</span>
                                </a>
                            ))}
                        </div>
                        <p className="text-[#4c739a] dark:text-slate-600 text-sm font-normal">
                            © 2023 HealthApp Indonesia. All rights reserved.
                        </p>
                    </footer>
                </div>
            </div>
        </div>
    )
}

export default Footer
