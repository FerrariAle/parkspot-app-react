import { NavLink } from 'react-router-dom';
export default function Header() {
    return (
        <header className="bg-white shadow-sm border-b border-zinc-200">
            <nav className="container mx-auto p-4 flex justify-between items-center">
                <NavLink to="/" className="text-xl font-bold text-primary-900">ParkSpot</NavLink>
                <div className="flex items-center gap-6">
                    <NavLink to="/" className={({ isActive }) => `text-sm font-semibold ${isActive ? 'text-primary-900' : 'text-zinc-600 hover:text-primary-900'}`}>Pátio</NavLink>
                    <NavLink to="/history" className={({ isActive }) => `text-sm font-semibold ${isActive ? 'text-primary-900' : 'text-zinc-600 hover:text-primary-900'}`}>Histórico</NavLink>
                </div>
            </nav>
        </header>
    );
}