
import React from 'react';

const ChatHistory = ({ messages }) => {
    return (
        <div className="flex-1 space-y-6 overflow-y-auto p-4 scrollbar-hide">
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

                const isMe = msg.sender === 'patient';

                return (
                    <div key={msg.id} className={`flex items-end gap-2 ${isMe ? 'justify-end' : 'justify-start'}`}>
                        {!isMe && (
                            <img src={msg.avatar} alt="Doctor" className="size-8 rounded-full object-cover mb-1" />
                        )}

                        <div className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm ${isMe
                                ? 'rounded-br-none bg-primary text-white'
                                : 'rounded-bl-none bg-white dark:bg-[#1a2634] border border-slate-100 dark:border-slate-800 text-[#0d141b] dark:text-white shadow-sm'
                            }`}>
                            <p>{msg.message}</p>
                            <span className={`mt-1 block text-[10px] ${isMe ? 'text-blue-100' : 'text-slate-400'}`}>
                                {msg.time}
                            </span>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default ChatHistory;
