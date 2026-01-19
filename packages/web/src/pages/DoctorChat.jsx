import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation, useSearchParams, Link } from 'react-router-dom';
import Icon from '../components/ui/Icon';
import { useDoctor } from '../hooks';
import { mockDoctors } from '../utils/mockData';

const DoctorChat = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [searchParams] = useSearchParams();
    const messagesEndRef = useRef(null);

    // Get doctor ID from searchParams or localStorage
    const doctorIdFromUrl = searchParams.get('doctor');
    const storedConsultation = JSON.parse(localStorage.getItem('currentConsultation') || '{}');
    const doctorId = doctorIdFromUrl || storedConsultation.doctorId;

    // Fetch doctor from API
    const { data: apiDoctor } = useDoctor(doctorId);

    // Fallback to mock data or location state
    const fallbackDoctor = location.state?.doctor ||
        mockDoctors.find(d => d.id === parseInt(doctorId)) ||
        (storedConsultation.doctor) ||
        mockDoctors[0];

    const doctorData = apiDoctor || fallbackDoctor;

    // Format doctor object for component use
    const doctor = {
        id: doctorData.id,
        name: doctorData.name,
        specialty: doctorData.specialty || doctorData.specialization || 'Dokter Umum',
        avatar: doctorData.image || doctorData.avatar || 'https://via.placeholder.com/80'
    };

    // Save current consultation to localStorage for persistence
    useEffect(() => {
        if (doctorId && doctor.name) {
            localStorage.setItem('currentConsultation', JSON.stringify({
                doctorId: doctorId,
                doctor: doctor,
                startedAt: storedConsultation.startedAt || new Date().toISOString()
            }));
        }
    }, [doctorId, doctor.name]);

    // Timer state (15 menit = 900 detik)
    const [timeLeft, setTimeLeft] = useState(900);

    // Messages state
    const [messages, setMessages] = useState([
        {
            id: 1,
            sender: 'system',
            message: 'Pembayaran berhasil. Konsultasi dimulai.',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        },
        {
            id: 2,
            sender: 'doctor',
            message: `Halo! Saya ${doctor.name}. Terima kasih telah melakukan pembayaran. Ada yang bisa saya bantu hari ini?`,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            avatar: doctor.avatar
        }
    ]);

    const [inputMessage, setInputMessage] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    // Scroll to bottom when messages change
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Timer countdown
    useEffect(() => {
        if (timeLeft <= 0) return;

        const timer = setInterval(() => {
            setTimeLeft(prev => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft]);

    // Format time
    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    // Send message
    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!inputMessage.trim()) return;

        const newMessage = {
            id: Date.now(),
            sender: 'patient',
            message: inputMessage,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, newMessage]);
        setInputMessage('');

        // Simulate doctor typing
        setIsTyping(true);

        // Simulate doctor reply
        setTimeout(() => {
            setIsTyping(false);
            const replies = [
                "Baik, saya mengerti keluhan Anda. Bisa ceritakan lebih detail?",
                "Apakah ada gejala lain yang Anda rasakan?",
                "Sudah berapa lama Anda mengalami keluhan ini?",
                "Saya akan meresepkan obat untuk meredakan gejalanya.",
                "Apakah Anda memiliki alergi terhadap obat tertentu?"
            ];
            const randomReply = replies[Math.floor(Math.random() * replies.length)];

            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                sender: 'doctor',
                message: randomReply,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                avatar: doctor.avatar
            }]);
        }, 1500 + Math.random() * 1000);
    };

    // End consultation
    const handleEndConsultation = () => {
        // Get existing consultation history from localStorage
        const existingHistory = JSON.parse(localStorage.getItem('consultationHistory') || '[]');

        // Create completed consultation record
        const completedConsultation = {
            id: `cons-${Date.now()}`,
            doctor: {
                id: doctor.id,
                name: doctor.name,
                specialty: doctor.specialty,
                image: doctor.avatar
            },
            status: 'completed',
            type: 'online',
            createdAt: new Date().toISOString(),
            diagnosis: 'Konsultasi selesai. Silakan periksa resep obat jika diberikan.'
        };

        // Add to history and save
        const updatedHistory = [completedConsultation, ...existingHistory];
        localStorage.setItem('consultationHistory', JSON.stringify(updatedHistory));

        // Save medicine reminders (prescription from doctor)
        const prescriptionMedicines = [
            {
                id: `med-${Date.now()}-1`,
                name: "Paracetamol 500mg",
                dose: "3x1 sesudah makan",
                times: ["08:00", "13:00", "19:00"],
                doctorName: doctor.name,
                createdAt: new Date().toISOString()
            },
            {
                id: `med-${Date.now()}-2`,
                name: "Vitamin C 500mg",
                dose: "1x1 sesudah makan",
                times: ["08:00"],
                doctorName: doctor.name,
                createdAt: new Date().toISOString()
            },
            {
                id: `med-${Date.now()}-3`,
                name: "Obat Batuk Syrup",
                dose: "3x1 sendok takar",
                times: ["08:00", "13:00", "19:00"],
                doctorName: doctor.name,
                createdAt: new Date().toISOString()
            },
        ];

        // Get existing reminders and add new ones
        const existingReminders = JSON.parse(localStorage.getItem('medicineReminders') || '[]');
        const updatedReminders = [...prescriptionMedicines, ...existingReminders];
        localStorage.setItem('medicineReminders', JSON.stringify(updatedReminders));

        // Clear current consultation from localStorage
        localStorage.removeItem('currentConsultation');

        // Navigate to consultation history
        navigate('/consultation-history');
    };

    return (
        <div className="flex h-screen flex-col bg-background-light dark:bg-background-dark font-sans text-[#0d141b] dark:text-white transition-colors overflow-hidden">
            {/* Header */}
            <header className="sticky top-0 z-50 flex h-16 w-full items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101922] px-4 shadow-sm">
                <div className="flex items-center gap-4">
                    <Link to="/" className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200">
                        <Icon name="arrow_back" size={24} />
                    </Link>
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <img
                                src={doctor.avatar}
                                alt={doctor.name}
                                className="size-10 rounded-full object-cover"
                            />
                            <div className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-white dark:border-[#101922] bg-emerald-500"></div>
                        </div>
                        <div>
                            <h2 className="text-sm font-bold text-[#0d141b] dark:text-white">{doctor.name}</h2>
                            <p className="text-xs text-slate-500 dark:text-slate-400">{doctor.specialty}</p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <div className={`flex items-center gap-2 rounded-lg px-3 py-1.5 ${timeLeft <= 60 ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400' : 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400'}`}>
                        <Icon name="timer" size={18} />
                        <span className="text-sm font-bold">{formatTime(timeLeft)}</span>
                    </div>
                    <button
                        onClick={handleEndConsultation}
                        className="flex items-center gap-2 rounded-lg bg-red-600 hover:bg-red-700 px-4 py-1.5 text-white transition-colors"
                    >
                        <Icon name="call_end" size={18} />
                        <span className="text-sm font-bold hidden sm:inline">Akhiri</span>
                    </button>
                </div>
            </header>

            {/* Success Banner */}
            <div className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-3 flex items-center gap-3">
                <Icon name="check_circle" size={24} />
                <div>
                    <p className="font-bold text-sm">Pembayaran Berhasil!</p>
                    <p className="text-xs text-emerald-100">Konsultasi Anda telah dimulai. Silakan chat dengan dokter.</p>
                </div>
            </div>

            {/* Chat Messages */}
            <main className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
                {messages.map((msg) => {
                    if (msg.sender === 'system') {
                        return (
                            <div key={msg.id} className="flex justify-center">
                                <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-4 py-1 text-xs text-slate-500 dark:text-slate-400">
                                    {msg.message}
                                </span>
                            </div>
                        );
                    }

                    const isPatient = msg.sender === 'patient';

                    return (
                        <div key={msg.id} className={`flex items-end gap-2 ${isPatient ? 'justify-end' : 'justify-start'}`}>
                            {!isPatient && (
                                <img src={msg.avatar} alt="Doctor" className="size-8 rounded-full object-cover mb-1" />
                            )}

                            <div className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm ${isPatient
                                ? 'rounded-br-none bg-primary text-white'
                                : 'rounded-bl-none bg-white dark:bg-[#1a2634] border border-slate-100 dark:border-slate-800 text-[#0d141b] dark:text-white shadow-sm'
                                }`}>
                                <p>{msg.message}</p>
                                <span className={`mt-1 block text-[10px] ${isPatient ? 'text-blue-100' : 'text-slate-400'}`}>
                                    {msg.time}
                                </span>
                            </div>
                        </div>
                    );
                })}

                {/* Typing Indicator */}
                {isTyping && (
                    <div className="flex items-end gap-2 justify-start">
                        <img src={doctor.avatar} alt="Doctor" className="size-8 rounded-full object-cover mb-1" />
                        <div className="rounded-2xl rounded-bl-none bg-white dark:bg-[#1a2634] border border-slate-100 dark:border-slate-800 px-4 py-3 shadow-sm">
                            <div className="flex gap-1">
                                <span className="size-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                                <span className="size-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                                <span className="size-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '300ms' }}></span>
                            </div>
                        </div>
                    </div>
                )}

                <div ref={messagesEndRef} />
            </main>

            {/* Quick Actions */}
            <div className="border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-[#0d141b] px-4 py-2">
                <div className="flex gap-2 overflow-x-auto scrollbar-hide">
                    {['Keluhan saya...', 'Sudah berapa lama?', 'Obat yang dikonsumsi', 'Alergi obat'].map((action, idx) => (
                        <button
                            key={idx}
                            onClick={() => setInputMessage(action)}
                            className="whitespace-nowrap rounded-full bg-white dark:bg-[#1a2634] border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs text-slate-600 dark:text-slate-300 hover:border-primary hover:text-primary transition-colors"
                        >
                            {action}
                        </button>
                    ))}
                </div>
            </div>

            {/* Chat Input */}
            <form
                onSubmit={handleSendMessage}
                className="sticky bottom-0 z-50 flex items-center gap-2 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101922] p-4"
            >
                <button type="button" className="text-slate-400 hover:text-primary transition-colors">
                    <Icon name="add_circle" size={28} />
                </button>
                <button type="button" className="text-slate-400 hover:text-primary transition-colors">
                    <Icon name="image" size={28} />
                </button>

                <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder="Tulis pesan..."
                    className="flex-1 rounded-full bg-slate-100 dark:bg-[#1a2634] px-4 py-2.5 text-sm text-[#0d141b] dark:text-white outline-none focus:ring-2 focus:ring-primary/20"
                />

                <button
                    type="submit"
                    disabled={!inputMessage.trim()}
                    className="flex size-10 items-center justify-center rounded-full bg-primary text-white disabled:opacity-50 hover:bg-primary-dark transition-colors"
                >
                    <Icon name="send" size={20} className="ml-0.5" />
                </button>
            </form>
        </div>
    );
};

export default DoctorChat;
