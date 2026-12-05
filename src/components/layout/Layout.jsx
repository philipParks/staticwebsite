import { Outlet } from 'react-router-dom';
import Navbar from './sections/Navbar.jsx';
import Footer from './sections/Footer.jsx';

export default function Layout() {
    return (
        <div className="min-h-screen flex flex-col bg-white text-gray-900">
            <Navbar />
            <main className="flex-grow container mx-auto px-4 py-8">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}