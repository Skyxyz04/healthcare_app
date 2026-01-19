
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ConsultationHeader from '../components/layout/ConsultationHeader';
import ChatHistory from '../components/ui/ChatHistory';
import ChatInput from '../components/ui/ChatInput';
import PiPVideo from '../components/ui/PiPVideo';
import { useConsultationMessages, useSendMessage } from '../hooks';
import { mockChatHistory } from '../utils/mockData';

const ConsultationRoom = () => {
    const { id: consultationId } = useParams();

    // Local messages state (starts with mock data, merges with API data)
    const [localMessages, setLocalMessages] = useState([]);

    // Fetch messages from API if consultation ID exists
    const { data: apiMessages, isLoading } = useConsultationMessages(consultationId, {
        enabled: !!consultationId,
        refetchInterval: 5000, // Poll every 5 seconds for new messages
    });

    // Send message mutation
    const sendMessageMutation = useSendMessage();

    // Merge API messages with local state
    useEffect(() => {
        if (apiMessages?.length > 0) {
            // Transform API messages to component format
            const formatted = apiMessages.map(msg => ({
                id: msg.id,
                sender: msg.senderType === 'doctor' ? 'doctor' : (msg.senderType === 'system' ? 'system' : 'patient'),
                message: msg.content,
                time: new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                avatar: msg.senderType === 'doctor' ? msg.senderAvatar : undefined,
            }));
            setLocalMessages(formatted);
        } else if (!consultationId) {
            // Use mock data for demo/development
            setLocalMessages(mockChatHistory);
        }
    }, [apiMessages, consultationId]);

    // Initialize with mock data if no consultation ID
    useEffect(() => {
        if (!consultationId && localMessages.length === 0) {
            setLocalMessages(mockChatHistory);
        }
    }, [consultationId, localMessages.length]);

    const handleSendMessage = async (text) => {
        const newMessage = {
            id: Date.now(),
            sender: 'patient',
            message: text,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        // Optimistically add message to local state
        setLocalMessages(prev => [...prev, newMessage]);

        // If we have a consultation ID, send to API
        if (consultationId) {
            try {
                await sendMessageMutation.mutateAsync({
                    consultationId,
                    content: text,
                    senderType: 'patient'
                });
            } catch (error) {
                console.error('Failed to send message:', error);
                // Keep the optimistic update even if API fails
            }
        } else {
            // Demo mode: Simulate doctor reply
            setTimeout(() => {
                const reply = {
                    id: Date.now() + 1,
                    sender: 'doctor',
                    message: "Baik, saya mengerti. Saya akan meresepkan obat untuk meredakan gejalanya.",
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAV-SVI3TZVTBuSdLIdvytDcHczrkVLAsJuPI7F-A8PapaY3NBDOKVbX1POgX5U-TkcJJlrdgnVcTg8bbsSL-iQFcQSHanNPZxo99u-eNjRZqBnRhKgofHnyAeUttU0wWm5reeANg2ojOfjisG04-XnCivPuhynBTCE2aKTiBMJn5VRqY_mY-9e8RIPAeHd2BILhHU5jq-QW0q1UgiLc-hF78UN2-RyqtZzPv0CHUZ_vCDkEq7kT18VDLLgsdFvctIKSJ0Aao54zkE"
                };
                setLocalMessages(prev => [...prev, reply]);
            }, 2000);
        }
    };

    return (
        <div className="flex h-screen flex-col bg-background-light dark:bg-background-dark font-sans text-[#0d141b] dark:text-white transition-colors overflow-hidden">
            <ConsultationHeader />

            <main className="relative flex flex-1 flex-col overflow-hidden">
                {isLoading && consultationId ? (
                    <div className="flex-1 flex items-center justify-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                    </div>
                ) : (
                    <ChatHistory messages={localMessages} />
                )}
                <ChatInput
                    onSend={handleSendMessage}
                    disabled={sendMessageMutation.isPending}
                />

                <PiPVideo />
            </main>
        </div>
    );
};

export default ConsultationRoom;
