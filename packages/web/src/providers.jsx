/**
 * App Providers
 * Wraps the app with all necessary providers
 */
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './lib/query-client';
import { WalletProvider } from './contexts/WalletContext';

/**
 * Combined providers component
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components
 */
export function Providers({ children }) {
    return (
        <QueryClientProvider client={queryClient}>
            <WalletProvider>
                {children}
            </WalletProvider>
        </QueryClientProvider>
    );
}

export default Providers;

