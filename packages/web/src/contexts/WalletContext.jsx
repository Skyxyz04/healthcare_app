
import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockTransactions } from '../utils/mockData';

const WalletContext = createContext(null);

const WALLET_STORAGE_KEY = 'healthapp_wallet_data';

export function WalletProvider({ children }) {
    // Initialize from localStorage or defaults
    const [balance, setBalance] = useState(() => {
        const stored = localStorage.getItem(WALLET_STORAGE_KEY);
        if (stored) {
            const data = JSON.parse(stored);
            return data.balance ?? 1500000;
        }
        return 1500000;
    });

    const [transactions, setTransactions] = useState(() => {
        const stored = localStorage.getItem(WALLET_STORAGE_KEY);
        if (stored) {
            const data = JSON.parse(stored);
            return data.transactions ?? mockTransactions;
        }
        return mockTransactions;
    });

    const [savedCards, setSavedCards] = useState(() => {
        const stored = localStorage.getItem(WALLET_STORAGE_KEY);
        if (stored) {
            const data = JSON.parse(stored);
            return data.savedCards ?? [{ id: 1, type: 'BCA Debit', lastFour: '8829' }];
        }
        return [{ id: 1, type: 'BCA Debit', lastFour: '8829' }];
    });

    // Persist to localStorage whenever state changes
    useEffect(() => {
        localStorage.setItem(WALLET_STORAGE_KEY, JSON.stringify({
            balance,
            transactions,
            savedCards
        }));
    }, [balance, transactions, savedCards]);

    const topUp = (amount) => {
        if (amount > 0) {
            setBalance(prev => prev + amount);
            const newTransaction = {
                id: Date.now(),
                title: "Top Up Saldo",
                date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }),
                amount: amount,
                type: "credit",
                status: "Berhasil"
            };
            setTransactions(prev => [newTransaction, ...prev]);
            return true;
        }
        return false;
    };

    const deduct = (amount, description = "Pembayaran") => {
        if (amount > 0 && balance >= amount) {
            setBalance(prev => prev - amount);
            const newTransaction = {
                id: Date.now(),
                title: description,
                date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }),
                amount: -amount,
                type: "debit",
                status: "Berhasil"
            };
            setTransactions(prev => [newTransaction, ...prev]);
            return true;
        }
        return false;
    };

    const addCard = (cardData) => {
        const lastFour = cardData.number.slice(-4);
        const newCard = {
            id: Date.now(),
            type: 'Kartu ' + cardData.name.split(' ')[0],
            lastFour
        };
        setSavedCards(prev => [...prev, newCard]);
        return true;
    };

    const removeCard = (cardId) => {
        setSavedCards(prev => prev.filter(card => card.id !== cardId));
        return true;
    };

    const value = {
        balance,
        transactions,
        savedCards,
        topUp,
        deduct,
        addCard,
        removeCard,
    };

    return (
        <WalletContext.Provider value={value}>
            {children}
        </WalletContext.Provider>
    );
}

export function useWallet() {
    const context = useContext(WalletContext);
    if (!context) {
        throw new Error('useWallet must be used within a WalletProvider');
    }
    return context;
}

export default WalletContext;
