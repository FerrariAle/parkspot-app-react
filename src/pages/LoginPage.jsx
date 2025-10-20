import { useState } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
    const [apiError, setApiError] = useState(null);
    const { login, isAuthenticating } = useAuth();
    const { register, handleSubmit, formState: { errors } } = useForm();

    const onSubmit = async (data) => {
        setApiError(null);
        try {
            await login(data.username, data.password);
        } catch (err) {
            setApiError(err.message);
        }
    };


    return (
        <div className="flex justify-center items-center h-full w-full">
            <div className="w-full max-w-sm p-8 bg-white rounded-2xl shadow-sm">
                <h1 className="text-3xl font-semibold text-zinc-800 text-center mb-6">Acesso ao Painel</h1>
                {apiError && <p className="text-red-500 text-center mb-4">{apiError}</p>}
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label>Usuário</label>
                        <input
                            type="text"
                            defaultValue="emilys"
                            {...register('username', { required: "Usuário é obrigatório." })}
                            className="mt-1 block w-full px-3 py-2 bg-zinc-100 border-none rounded-xl focus:ring-2 focus:ring-primary-500"
                        />
                        {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username.message}</p>}
                    </div>
                    <div>
                        <label>Senha</label>
                        <input
                            type="password"
                            defaultValue="emilyspass"
                            {...register('password', { required: "Senha é obrigatória." })}
                            className="mt-1 block w-full px-3 py-2 bg-zinc-100 border-none rounded-xl focus:ring-2 focus:ring-primary-500"
                        />
                        {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
                    </div>
                    <button type="submit" disabled={isAuthenticating} className="w-full py-3 mt-4 rounded-full font-bold text-white bg-primary-900 hover:bg-primary-800 disabled:bg-zinc-400">
                        {isAuthenticating ? 'Entrando...' : 'Entrar'}
                    </button>
                </form>
            </div>
        </div>
    );
}