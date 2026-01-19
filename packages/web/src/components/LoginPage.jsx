import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Form fields
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        password: '',
    });

    const handleChange = (e) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const apiUrl = 'http://localhost:3001/api/users';

            if (isLogin) {
                // LOGIN: Call login API
                const response = await fetch(`${apiUrl}/login`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        phone: formData.phone,
                        password: formData.password
                    }),
                });

                const data = await response.json();

                if (!response.ok) {
                    setError(data.error || 'Login gagal');
                    setLoading(false);
                    return;
                }

                // Save user to localStorage and redirect
                localStorage.setItem('currentUser', JSON.stringify(data.user));
                navigate('/');

            } else {
                // REGISTER: Call register API
                const response = await fetch(`${apiUrl}/register`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        name: formData.name,
                        phone: formData.phone,
                        password: formData.password
                    }),
                });

                const data = await response.json();

                if (!response.ok) {
                    setError(data.error || 'Registrasi gagal');
                    setLoading(false);
                    return;
                }

                // Save user to localStorage and redirect
                localStorage.setItem('currentUser', JSON.stringify(data.user));
                navigate('/');
            }
        } catch (err) {
            console.error('Auth error:', err);
            setError('Tidak dapat terhubung ke server. Pastikan backend berjalan di port 3001.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-1 w-full h-screen overflow-hidden">
            {/* Left Side: Hero Image / Branding (Hidden on mobile) */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-primary/10 items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        alt="Professional doctor consulting with a patient in a bright modern medical office"
                        className="w-full h-full object-cover opacity-90 mix-blend-overlay"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmxcCUlQZyfAGjAYTAlfdjlUroyr8-FDThIt-sAWU2qvhhFCFql3FF-rtXA2YTBSRQGVhTsKh6miBXTyFvmneq-hRnuxgYSInWCM3Mb3cfoFQexJrYdSbiwOvzlUbcjKLrzcwVHgsDCX3Dw1SQ6pr6qhQtqOB0A6Qid8edrzofpjgPg-3nMRsKgfisQRDTKU5Z82VEWKZI3MSMjA8JL_OPfQjd3UONwieMaPcXvebZKohNBdkQi646rDdKHNLbDbBwwZM27FPUsmk"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-primary/40 mix-blend-multiply"></div>
                </div>

                <div className="relative z-10 p-12 max-w-lg text-white animate-fade-in">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="size-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center">
                            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                <path d="M36.7273 44C33.9891 44 31.6043 39.8386 30.3636 33.69C29.123 39.8386 26.7382 44 24 44C21.2618 44 18.877 39.8386 17.6364 33.69C16.3957 39.8386 14.0109 44 11.2727 44C7.25611 44 4 35.0457 4 24C4 12.9543 7.25611 4 11.2727 4C14.0109 4 16.3957 8.16144 17.6364 14.31C18.877 8.16144 21.2618 4 24 4C26.7382 4 29.123 8.16144 30.3636 14.31C31.6043 8.16144 33.9891 4 36.7273 4C40.7439 4 44 12.9543 44 24C44 35.0457 40.7439 44 36.7273 44Z" fill="currentColor"></path>
                            </svg>
                        </div>
                        <h1 className="text-3xl font-bold tracking-tight">Anugerah Sehat</h1>
                    </div>

                    <h2 className="text-4xl font-bold leading-tight mb-4">Perjalanan Sehatmu Dimulai Di Sini</h2>
                    <p className="text-lg text-blue-100/90 font-medium leading-relaxed">Akses data medis, buat janji, dan konsultasi dengan spesialis dengan aman dari mana saja.</p>

                    <div className="mt-12 flex items-center gap-4">
                        <div className="flex -space-x-3">
                            <img alt="User avatar" className="w-10 h-10 rounded-full border-2 border-primary" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCXtt_rx4DismuqO0Shyi1Cu34FT8ITuO3eJrOQvd8Y05lSKwbNnpHiG7Joi0rza1Wu9ISA46t6jaXkVI368YzjqaGzG7eA5sOILLSxQvU6ndOWWpEf_3DliqngAxw1CCZfgIpvqhwqzjT33vnqQszrlyz5pTTdlu2zoTiIYTUdJeMKeSxOfbXQmyIBp0WFI0hpBISxupuv-CSqkErC9Y5iFTCOwJ6xTpAXZamUj3e5aEoRP25Vr7BEV0YJVqHl2iCwjja0xpGOFU" />
                            <img alt="User avatar" className="w-10 h-10 rounded-full border-2 border-primary" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBm9Qkj5uBUrg2qGo2301tc0rPI2FE6AB5Kc3ztMd-vT7BbX6kB_mPyMNxwNVUr0CEnp99JiypYHh3qEy6lkHMRm3I4PMJkhCceIty-ettBG9lZR88RfApXysjilDhmW-CDFtOgS6CjJPJO6htmeTzg7GUq9-ahTzv1FBhhn_HUwDTc9yCo-9dRMezszDxku1Usyd64IajX9xrhDnnHPvabXK0_5yVYZ6p35GPW6EGvTwqKf4fHMBylWOEgrQ2TSNRTA9TJj1rClg" />
                            <img alt="User avatar" className="w-10 h-10 rounded-full border-2 border-primary" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJquShJtualrRCw8gU5XptyOawH8IOsJz0ECFbkNcKiU8cmTE40krUiXPQwOl9em6Uvhy3apQoOsKZajUAp6rYnzb5yME5UO9SF3MlD3f2kUJVJmtn7blJ1cSYQOlQxU36jAdDLW6lvAEE1jlUlTRcfuFT1SR-5vGsLrUlp2iLOabt6jEBcwaU8t6I4P36Nhc1_TaZscZRh7UCJ29qk2TtH0HPFWxfy0xoxrGc3vuJdXmN-aneIkSRKmljXA-5YXwbEXU9Guv-0qk" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side: Login Form */}
            <div className="flex-1 flex flex-col justify-center items-center p-6 lg:p-12 relative bg-surface-light dark:bg-surface-dark overflow-y-auto">
                {/* Mobile Logo */}
                <div className="lg:hidden absolute top-6 left-6 flex items-center gap-2 text-primary">
                    <div className="size-6">
                        <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                            <path d="M36.7273 44C33.9891 44 31.6043 39.8386 30.3636 33.69C29.123 39.8386 26.7382 44 24 44C21.2618 44 18.877 39.8386 17.6364 33.69C16.3957 39.8386 14.0109 44 11.2727 44C7.25611 44 4 35.0457 4 24C4 12.9543 7.25611 4 11.2727 4C14.0109 4 16.3957 8.16144 17.6364 14.31C18.877 8.16144 21.2618 4 24 4C26.7382 4 29.123 8.16144 30.3636 14.31C31.6043 8.16144 33.9891 4 36.7273 4C40.7439 4 44 12.9543 44 24C44 35.0457 40.7439 44 36.7273 44Z"></path>
                        </svg>
                    </div>
                    <span className="font-bold text-lg text-slate-900 dark:text-white">Anugerah Sehat</span>
                </div>

                <div className="w-full max-w-md space-y-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
                    {/* Toggle Login/Register */}
                    <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
                        <button
                            type="button"
                            onClick={() => setIsLogin(true)}
                            className={`flex-1 py-2.5 rounded-lg font-semibold text-sm transition-all ${isLogin
                                    ? 'bg-white dark:bg-slate-700 text-primary shadow-sm'
                                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
                                }`}
                        >
                            Masuk
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsLogin(false)}
                            className={`flex-1 py-2.5 rounded-lg font-semibold text-sm transition-all ${!isLogin
                                    ? 'bg-white dark:bg-slate-700 text-primary shadow-sm'
                                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
                                }`}
                        >
                            Daftar
                        </button>
                    </div>

                    <div className="text-center lg:text-left">
                        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
                            {isLogin ? 'Selamat Datang Kembali' : 'Buat Akun Baru'}
                        </h2>
                        <p className="text-slate-500 dark:text-slate-400">
                            {isLogin
                                ? 'Masukkan nomor telepon dan password untuk mengakses akun Anda.'
                                : 'Lengkapi data berikut untuk mendaftar.'}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Error Message */}
                        {error && (
                            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 text-red-600 dark:text-red-400 text-sm">
                                {error}
                            </div>
                        )}

                        {/* Name (only for register) */}
                        {!isLogin && (
                            <div className="space-y-2">
                                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300" htmlFor="name">
                                    Nama Lengkap
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required={!isLogin}
                                    className="form-input block w-full px-4 py-3.5 text-base rounded-lg border-slate-300 bg-white dark:bg-slate-800 dark:border-slate-600 dark:text-white focus:border-primary focus:ring-primary shadow-sm placeholder:text-slate-400 transition-colors"
                                    placeholder="Masukkan nama lengkap"
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                            </div>
                        )}

                        {/* Phone Input */}
                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300" htmlFor="phone">
                                Nomor Telepon
                            </label>
                            <div className="relative flex items-center">
                                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none z-10">
                                    <span className="text-xl mr-2">🇮🇩</span>
                                    <span className="text-slate-500 dark:text-slate-400 font-medium border-r border-slate-300 dark:border-slate-600 pr-2">+62</span>
                                </div>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    required
                                    className="form-input block w-full pl-[5.5rem] pr-4 py-3.5 text-base rounded-lg border-slate-300 bg-white dark:bg-slate-800 dark:border-slate-600 dark:text-white focus:border-primary focus:ring-primary shadow-sm placeholder:text-slate-400 transition-colors"
                                    placeholder="8xx-xxxx-xxxx"
                                    value={formData.phone}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        {/* Password Input */}
                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300" htmlFor="password">
                                Password
                            </label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                required
                                className="form-input block w-full px-4 py-3.5 text-base rounded-lg border-slate-300 bg-white dark:bg-slate-800 dark:border-slate-600 dark:text-white focus:border-primary focus:ring-primary shadow-sm placeholder:text-slate-400 transition-colors"
                                placeholder="Masukkan password"
                                value={formData.password}
                                onChange={handleChange}
                            />
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full h-12 bg-primary hover:bg-primary-dark disabled:bg-primary/50 text-white text-base font-bold rounded-lg shadow-lg shadow-primary/20 transition-all duration-200 flex items-center justify-center gap-2 group"
                        >
                            {loading ? (
                                <span className="material-symbols-outlined animate-spin">progress_activity</span>
                            ) : (
                                <>
                                    <span>{isLogin ? 'Masuk' : 'Daftar'}</span>
                                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                                </>
                            )}
                        </button>
                    </form>

                    {/* Footer Help */}
                    <div className="text-center space-y-4 pt-4">
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            {isLogin ? 'Belum punya akun?' : 'Sudah punya akun?'}{' '}
                            <button
                                type="button"
                                onClick={() => setIsLogin(!isLogin)}
                                className="text-primary font-medium hover:underline"
                            >
                                {isLogin ? 'Daftar sekarang' : 'Masuk'}
                            </button>
                        </p>
                        <p className="text-xs text-slate-400 dark:text-slate-500 max-w-xs mx-auto">
                            Dengan melanjutkan, Anda setuju dengan <a href="#" className="underline hover:text-slate-600 dark:hover:text-slate-300">Syarat & Ketentuan</a> dan <a href="#" className="underline hover:text-slate-600 dark:hover:text-slate-300">Kebijakan Privasi</a>.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
