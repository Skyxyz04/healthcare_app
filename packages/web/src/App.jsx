import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './contexts/CartContext';
import { WalletProvider } from './contexts/WalletContext';
import LoginPage from './components/LoginPage';
import Dashboard from './pages/Dashboard';
import DoctorSearch from './pages/DoctorSearch';
import DoctorProfile from './pages/DoctorProfile';
import PaymentConfirmation from './pages/PaymentConfirmation';
import LabPayment from './pages/LabPayment';
import MedicinePayment from './pages/MedicinePayment';
import ConsultationRoom from './pages/ConsultationRoom';
import PostEncounterSummary from './pages/PostEncounterSummary';
import MedicalWallet from './pages/MedicalWallet';
import Hospitals from './pages/Hospitals';
import Articles from './pages/Articles';
import Pharmacy from './pages/Pharmacy';
import Lab from './pages/Lab';
import Profile from './pages/Profile';
import Notifications from './pages/Notifications';
import TebusObat from './pages/TebusObat';
import Cart from './pages/Cart';
import OrderHistory from './pages/OrderHistory';
import DoctorChat from './pages/DoctorChat';
import ConsultationHistory from './pages/ConsultationHistory';

function App() {
    return (
        <WalletProvider>
            <CartProvider>
                <BrowserRouter>
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/search" element={<DoctorSearch />} />
                        <Route path="/doctor/:id" element={<DoctorProfile />} />
                        <Route path="/payment" element={<PaymentConfirmation />} />
                        <Route path="/payment/lab" element={<LabPayment />} />
                        <Route path="/payment/medicine" element={<MedicinePayment />} />
                        <Route path="/doctor-chat" element={<DoctorChat />} />
                        <Route path="/consultation" element={<ConsultationRoom />} />
                        <Route path="/summary/:id" element={<PostEncounterSummary />} />
                        <Route path="/wallet" element={<MedicalWallet />} />
                        <Route path="/hospitals" element={<Hospitals />} />
                        <Route path="/articles" element={<Articles />} />
                        <Route path="/pharmacy" element={<Pharmacy />} />
                        <Route path="/lab" element={<Lab />} />
                        <Route path="/profile" element={<Profile />} />
                        <Route path="/notifications" element={<Notifications />} />
                        <Route path="/tebus-obat" element={<TebusObat />} />
                        <Route path="/cart" element={<Cart />} />
                        <Route path="/orders" element={<OrderHistory />} />
                        <Route path="/consultation-history" element={<ConsultationHistory />} />
                    </Routes>
                </BrowserRouter>
            </CartProvider>
        </WalletProvider>
    );
}

export default App;

