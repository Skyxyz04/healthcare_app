
import React, { useState } from 'react';
import Icon from './Icon';

const ChatInput = ({ onSend }) => {
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (message.trim()) {
            onSend(message);
            setMessage('');
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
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
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tulis pesan..."
                className="flex-1 rounded-full bg-slate-100 dark:bg-[#1a2634] px-4 py-2.5 text-sm text-[#0d141b] dark:text-white outline-none focus:ring-2 focus:ring-primary/20"
            />

            <button
                type="submit"
                disabled={!message.trim()}
                className="flex size-10 items-center justify-center rounded-full bg-primary text-white disabled:opacity-50 hover:bg-primary-dark transition-colors"
            >
                <Icon name="send" size={20} className="ml-0.5" />
            </button>
        </form>
    );
};

export default ChatInput;
