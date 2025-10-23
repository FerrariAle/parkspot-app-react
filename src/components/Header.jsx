import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Header() {
    const { user, logout } = useAuth();

    return (
        <header className="bg-white shadow-sm border-b border-zinc-200">
            <nav className="container mx-auto p-4 flex justify-between items-center">
                <NavLink to="/" className="text-xl font-bold text-primary-900">ParkSpot</NavLink>
                <div className="flex items-center gap-6">
                    <NavLink to="/" >Pátio</NavLink>
                    <NavLink to="/history" >Histórico</NavLink>
                    <NavLink to="/analytics" >Análise</NavLink>
                    {user && (
                        <div className="flex items-center gap-3">
                            <img src={user.image} alt="Avatar" className="w-8 h-8 rounded-full" />
                            <button onClick={logout} className="text-sm font-semibold text-zinc-600 hover:text-red-500">
                                Sair
                            </button>
                        </div>
                    )}
                </div>
            </nav>
        </header >
    );
}