import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Icon from '../components/ui/Icon';
import { useUserConsultations } from '../hooks';

const Profile = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);
    const [consultations, setConsultations] = useState([]);

    const [showEditPersonal, setShowEditPersonal] = useState(false);
    const [showEditMedical, setShowEditMedical] = useState(false);
    const [editForm, setEditForm] = useState({});
    const [newAllergy, setNewAllergy] = useState('');

    // Load user data from localStorage or redirect to login
    useEffect(() => {
        const loadUser = () => {
            const storedUser = localStorage.getItem('currentUser');
            if (storedUser) {
                const userData = JSON.parse(storedUser);
                setUser({
                    id: userData.id,
                    name: userData.name || 'User',
                    email: userData.email || '-',
                    phone: userData.phone || '-',
                    birthDate: formatDate(userData.birthDate),
                    gender: userData.gender || '-',
                    bloodType: userData.bloodType || '-',
                    allergies: userData.allergies || [],
                    memberSince: formatMemberSince(userData.createdAt),
                });
                setLoading(false);
            } else {
                // No user logged in, redirect to login
                navigate('/login');
            }
        };
        loadUser();
    }, [navigate]);

    // Fetch consultations when user is loaded
    useEffect(() => {
        const fetchConsultations = async () => {
            if (!user?.id) return;
            try {
                const response = await fetch(`http://localhost:3001/api/consultations?userId=${user.id}`, {
                    credentials: 'include',
                });
                if (response.ok) {
                    const data = await response.json();
                    setConsultations(data);
                }
            } catch (err) {
                console.log('Could not fetch consultations:', err);
            }
        };
        fetchConsultations();
    }, [user?.id]);

    const formatDate = (dateStr) => {
        if (!dateStr) return '-';
        try {
            const date = new Date(dateStr);
            return date.toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            });
        } catch {
            return dateStr;
        }
    };

    const formatMemberSince = (dateStr) => {
        if (!dateStr) return 'Baru saja';
        try {
            const date = new Date(dateStr);
            return date.toLocaleDateString('id-ID', {
                month: 'long',
                year: 'numeric'
            });
        } catch {
            return 'Baru saja';
        }
    };

    const menuItems = [
        { icon: "history", label: "Riwayat Konsultasi", href: "/consultation-history" },
        { icon: "folder_shared", label: "Rekam Medis", href: "/wallet" },
        { icon: "family_restroom", label: "Keluarga", href: "/profile" },
        { icon: "notifications", label: "Notifikasi", href: "/notifications" },
        { icon: "settings", label: "Pengaturan", href: "/profile" },
        { icon: "help", label: "Bantuan", href: "/articles" },
    ];

    const handleSavePersonal = () => {
        const updatedUser = {
            ...user,
            name: editForm.name,
            email: editForm.email,
            phone: editForm.phone,
            birthDate: editForm.birthDate,
            gender: editForm.gender,
            bloodType: editForm.bloodType
        };
        setUser(updatedUser);

        // Also update localStorage
        const storedUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
        localStorage.setItem('currentUser', JSON.stringify({
            ...storedUser,
            name: editForm.name,
            email: editForm.email,
            phone: editForm.phone,
            birthDate: editForm.birthDate,
            gender: editForm.gender,
            bloodType: editForm.bloodType
        }));

        setShowEditPersonal(false);
    };

    const handleSaveMedical = () => {
        setUser(prev => ({
            ...prev,
            allergies: editForm.allergies
        }));

        // Also update localStorage
        const storedUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
        localStorage.setItem('currentUser', JSON.stringify({
            ...storedUser,
            allergies: editForm.allergies
        }));

        setShowEditMedical(false);
    };

    const handleAddAllergy = () => {
        if (newAllergy.trim()) {
            setEditForm(prev => ({
                ...prev,
                allergies: [...(prev.allergies || []), newAllergy.trim()]
            }));
            setNewAllergy('');
        }
    };

    const handleRemoveAllergy = (index) => {
        setEditForm(prev => ({
            ...prev,
            allergies: prev.allergies.filter((_, i) => i !== index)
        }));
    };

    const handleLogout = () => {
        if (confirm('Apakah Anda yakin ingin keluar?')) {
            localStorage.removeItem('currentUser');
            navigate('/login');
        }
    };

    const openEditPersonal = () => {
        setEditForm({ ...user });
        setShowEditPersonal(true);
    };

    const openEditMedical = () => {
        setEditForm({ ...user });
        setShowEditMedical(true);
    };

    // Loading state
    if (loading) {
        return (
            <div className="min-h-screen bg-background-light dark:bg-background-dark flex items-center justify-center">
                <div className="text-center">
                    <span className="material-symbols-outlined text-4xl text-primary animate-spin">progress_activity</span>
                    <p className="mt-2 text-slate-500">Memuat profil...</p>
                </div>
            </div>
        );
    }

    // No user
    if (!user) {
        return null;
    }

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans text-[#0d141b] dark:text-white transition-colors">
            <Header />

            <main className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
                {/* Breadcrumb */}
                <div className="mb-8 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <Link to="/" className="hover:text-primary">Beranda</Link>
                    <Icon name="chevron_right" size={16} />
                    <span className="text-primary font-medium">Profil Saya</span>
                </div>

                <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
                    {/* Left Column - Profile Card */}
                    <div className="space-y-6">
                        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2634] p-6 shadow-sm">
                            <div className="flex flex-col items-center">
                                <div className="relative mb-4">
                                    <div className="size-28 rounded-full bg-primary/10 flex items-center justify-center border-4 border-slate-100 dark:border-slate-700">
                                        <span className="text-4xl font-bold text-primary">
                                            {user.name?.charAt(0)?.toUpperCase() || 'U'}
                                        </span>
                                    </div>
                                    <button
                                        onClick={openEditPersonal}
                                        className="absolute bottom-0 right-0 rounded-full bg-primary p-2 text-white hover:bg-primary-dark transition-colors shadow-lg"
                                    >
                                        <Icon name="edit" size={16} />
                                    </button>
                                </div>

                                <h2 className="text-xl font-bold text-[#0d141b] dark:text-white">{user.name}</h2>
                                <p className="text-slate-500 dark:text-slate-400">{user.email}</p>

                                <div className="mt-4 flex items-center gap-2 rounded-full bg-emerald-100 dark:bg-emerald-900/30 px-4 py-1.5">
                                    <Icon name="verified" size={16} className="text-emerald-600 dark:text-emerald-400" />
                                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">Member Verified</span>
                                </div>

                                <p className="mt-4 text-xs text-slate-400">Member sejak {user.memberSince}</p>
                            </div>
                        </div>

                        {/* Menu Items */}
                        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2634] shadow-sm overflow-hidden">
                            {menuItems.map((item, index) => (
                                <Link
                                    key={index}
                                    to={item.href}
                                    className="flex items-center gap-4 px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-b border-slate-100 dark:border-slate-700 last:border-0"
                                >
                                    <Icon name={item.icon} className="text-slate-400" />
                                    <span className="font-medium text-[#0d141b] dark:text-white">{item.label}</span>
                                    <Icon name="chevron_right" size={20} className="ml-auto text-slate-400" />
                                </Link>
                            ))}
                        </div>

                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center justify-center gap-2 rounded-xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20 py-3 font-bold text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
                        >
                            <Icon name="logout" size={20} />
                            Keluar
                        </button>
                    </div>

                    {/* Right Column - Details */}
                    <div className="space-y-6">
                        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2634] p-6 shadow-sm">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-bold text-[#0d141b] dark:text-white">Informasi Pribadi</h3>
                                <button
                                    onClick={openEditPersonal}
                                    className="text-primary font-bold text-sm hover:underline"
                                >
                                    Edit
                                </button>
                            </div>

                            <div className="grid gap-6 sm:grid-cols-2">
                                <div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Nama Lengkap</p>
                                    <p className="font-medium text-[#0d141b] dark:text-white">{user.name}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Email</p>
                                    <p className="font-medium text-[#0d141b] dark:text-white">{user.email}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Nomor Telepon</p>
                                    <p className="font-medium text-[#0d141b] dark:text-white">{user.phone}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Tanggal Lahir</p>
                                    <p className="font-medium text-[#0d141b] dark:text-white">{user.birthDate}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Jenis Kelamin</p>
                                    <p className="font-medium text-[#0d141b] dark:text-white">{user.gender}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Golongan Darah</p>
                                    <p className="font-medium text-[#0d141b] dark:text-white">{user.bloodType}</p>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2634] p-6 shadow-sm">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-bold text-[#0d141b] dark:text-white">Informasi Medis</h3>
                                <button
                                    onClick={openEditMedical}
                                    className="text-primary font-bold text-sm hover:underline"
                                >
                                    Edit
                                </button>
                            </div>

                            <div>
                                <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">Alergi yang Diketahui</p>
                                <div className="flex flex-wrap gap-2">
                                    {user.allergies && user.allergies.length > 0 ? (
                                        user.allergies.map((allergy, index) => (
                                            <span key={index} className="rounded-full bg-red-50 dark:bg-red-900/20 px-3 py-1 text-sm font-medium text-red-600 dark:text-red-400">
                                                {allergy}
                                            </span>
                                        ))
                                    ) : (
                                        <p className="text-sm text-slate-400">Tidak ada alergi yang tercatat</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2634] p-6 shadow-sm">
                            <h3 className="text-lg font-bold text-[#0d141b] dark:text-white mb-4">Konsultasi Terakhir</h3>
                            {consultations.length > 0 ? (
                                <div className="space-y-3">
                                    {consultations.slice(0, 3).map((consultation) => (
                                        <div key={consultation.id} className="flex items-center gap-4 p-4 rounded-lg bg-slate-50 dark:bg-slate-800">
                                            <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center">
                                                <Icon name="medical_services" className="text-primary" />
                                            </div>
                                            <div className="flex-1">
                                                <p className="font-bold text-[#0d141b] dark:text-white">
                                                    Konsultasi #{consultation.id.slice(-6)}
                                                </p>
                                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                                    {new Date(consultation.createdAt).toLocaleDateString('id-ID', {
                                                        day: 'numeric',
                                                        month: 'short',
                                                        year: 'numeric'
                                                    })}
                                                </p>
                                            </div>
                                            <span className={`text-xs font-bold px-3 py-1 rounded-full ${consultation.status === 'completed'
                                                ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400'
                                                : consultation.status === 'ongoing'
                                                    ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
                                                    : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400'
                                                }`}>
                                                {consultation.status === 'completed' ? 'Selesai' :
                                                    consultation.status === 'ongoing' ? 'Berlangsung' : consultation.status}
                                            </span>
                                        </div>
                                    ))}
                                    {consultations.length > 3 && (
                                        <Link to="/consultation-history" className="block text-center text-sm text-primary font-bold hover:underline mt-2">
                                            Lihat Semua Riwayat
                                        </Link>
                                    )}
                                </div>
                            ) : (
                                <div className="flex items-center gap-4 p-4 rounded-lg bg-slate-50 dark:bg-slate-800">
                                    <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center">
                                        <Icon name="medical_services" className="text-primary" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-bold text-[#0d141b] dark:text-white">Belum ada konsultasi</p>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">Mulai konsultasi dengan dokter</p>
                                    </div>
                                    <Link to="/search" className="text-primary font-bold text-sm hover:underline">
                                        Cari Dokter
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />

            {/* Edit Personal Info Modal */}
            {showEditPersonal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#1a2634] p-6 shadow-xl max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-bold text-[#0d141b] dark:text-white">Edit Informasi Pribadi</h3>
                            <button
                                onClick={() => setShowEditPersonal(false)}
                                className="text-slate-400 hover:text-slate-600"
                            >
                                <Icon name="close" size={24} />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2 block">Nama Lengkap</label>
                                <input
                                    type="text"
                                    value={editForm.name || ''}
                                    onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0d1117] px-4 py-3 text-[#0d141b] dark:text-white outline-none focus:ring-2 focus:ring-primary/20"
                                />
                            </div>

                            <div>
                                <label className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2 block">Email</label>
                                <input
                                    type="email"
                                    value={editForm.email || ''}
                                    onChange={(e) => setEditForm(prev => ({ ...prev, email: e.target.value }))}
                                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0d1117] px-4 py-3 text-[#0d141b] dark:text-white outline-none focus:ring-2 focus:ring-primary/20"
                                />
                            </div>

                            <div>
                                <label className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2 block">Nomor Telepon</label>
                                <input
                                    type="tel"
                                    value={editForm.phone || ''}
                                    onChange={(e) => setEditForm(prev => ({ ...prev, phone: e.target.value }))}
                                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0d1117] px-4 py-3 text-[#0d141b] dark:text-white outline-none focus:ring-2 focus:ring-primary/20"
                                />
                            </div>

                            <div>
                                <label className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2 block">Tanggal Lahir</label>
                                <input
                                    type="date"
                                    value={editForm.birthDate || ''}
                                    onChange={(e) => setEditForm(prev => ({ ...prev, birthDate: e.target.value }))}
                                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0d1117] px-4 py-3 text-[#0d141b] dark:text-white outline-none focus:ring-2 focus:ring-primary/20"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2 block">Jenis Kelamin</label>
                                    <select
                                        value={editForm.gender || ''}
                                        onChange={(e) => setEditForm(prev => ({ ...prev, gender: e.target.value }))}
                                        className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0d1117] px-4 py-3 text-[#0d141b] dark:text-white outline-none focus:ring-2 focus:ring-primary/20"
                                    >
                                        <option value="Laki-laki">Laki-laki</option>
                                        <option value="Perempuan">Perempuan</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2 block">Golongan Darah</label>
                                    <select
                                        value={editForm.bloodType || ''}
                                        onChange={(e) => setEditForm(prev => ({ ...prev, bloodType: e.target.value }))}
                                        className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0d1117] px-4 py-3 text-[#0d141b] dark:text-white outline-none focus:ring-2 focus:ring-primary/20"
                                    >
                                        <option value="A">A</option>
                                        <option value="B">B</option>
                                        <option value="AB">AB</option>
                                        <option value="O">O</option>
                                        <option value="-">Tidak diketahui</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button
                                    onClick={() => setShowEditPersonal(false)}
                                    className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 py-3 font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                                >
                                    Batal
                                </button>
                                <button
                                    onClick={handleSavePersonal}
                                    className="flex-1 rounded-xl bg-primary py-3 font-bold text-white hover:bg-primary-dark transition-colors"
                                >
                                    Simpan
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit Medical Info Modal */}
            {showEditMedical && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#1a2634] p-6 shadow-xl">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-bold text-[#0d141b] dark:text-white">Edit Informasi Medis</h3>
                            <button
                                onClick={() => setShowEditMedical(false)}
                                className="text-slate-400 hover:text-slate-600"
                            >
                                <Icon name="close" size={24} />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2 block">Alergi yang Diketahui</label>
                                <div className="flex flex-wrap gap-2 mb-3">
                                    {(editForm.allergies || []).map((allergy, index) => (
                                        <span
                                            key={index}
                                            className="flex items-center gap-1 rounded-full bg-red-50 dark:bg-red-900/20 px-3 py-1 text-sm font-medium text-red-600 dark:text-red-400"
                                        >
                                            {allergy}
                                            <button
                                                onClick={() => handleRemoveAllergy(index)}
                                                className="ml-1 hover:text-red-800"
                                            >
                                                <Icon name="close" size={14} />
                                            </button>
                                        </span>
                                    ))}
                                </div>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={newAllergy}
                                        onChange={(e) => setNewAllergy(e.target.value)}
                                        placeholder="Tambah alergi baru"
                                        className="flex-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0d1117] px-4 py-2 text-[#0d141b] dark:text-white outline-none focus:ring-2 focus:ring-primary/20"
                                        onKeyPress={(e) => e.key === 'Enter' && handleAddAllergy()}
                                    />
                                    <button
                                        onClick={handleAddAllergy}
                                        className="rounded-lg bg-primary px-4 py-2 font-bold text-white hover:bg-primary-dark transition-colors"
                                    >
                                        <Icon name="add" size={20} />
                                    </button>
                                </div>
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button
                                    onClick={() => setShowEditMedical(false)}
                                    className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 py-3 font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                                >
                                    Batal
                                </button>
                                <button
                                    onClick={handleSaveMedical}
                                    className="flex-1 rounded-xl bg-primary py-3 font-bold text-white hover:bg-primary-dark transition-colors"
                                >
                                    Simpan
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Profile;
