import { useSearchParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../context/AuthContext";
import { useForm } from "react-hook-form";
import { format } from "date-fns";
import { useState } from "react";

const fetchHistory = async (token, params) => {
    console.log("Buscando histórico com os parâmetros:", params);
    const response = await fetch('https://dummyjson.com/posts?limit=50', {
        headers: { 'Authorization': `Bearer ${token}` },
    });
    if (!response.ok) throw new Error("Falha ao buscar histórico.");
    return response.json();
}

export default function HistoryPage() {
    const { token } = useAuth();

    const [searchParams, setSearchParams] = useSearchParams();

    const startDate = searchParams.get('startDate') || '';
    const endDate = searchParams.get('endDate') || '';

    const { register, handleSubmit } = useForm({
        defaultValues: { startDate, endDate }
    });

    const { data, status, error } = useQuery({
        queryKey: ['history', startDate, endDate, token],
        queryFn: () => fetchHistory(token, { startDate, endDate }),
        enabled: !!token,
    });

    const onFilterSubmit = (formData) => {
        setSearchParams({
            startDate: formData.startDate,
            endDate: formData.endDate
        });
    };

    if (status === 'pending') return <p>Carregando histórico...</p>;
    if (status === 'error') return <p className="text-red-500">Erro: {error.message}</p>;

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Histórico de Veículos</h1>

            <form onSubmit={handleSubmit(onFilterSubmit)} className="p-6 bg-white rounded-2xl shadow-sm flex items-end gap-4">
                <div>
                    <label htmlFor="startDate" className="block text-sm font-medium">De:</label>
                    <input
                        id="startDate"
                        type="date"
                        {...register('startDate')}
                        className="mt-1 p-2 bg-zinc-100 rounded-xl border-none"
                    />
                </div>
                <div>
                    <label htmlFor="endDate" className="block text-sm font-medium">Até:</label>
                    <input
                        id="endDate"
                        type="date"
                        {...register('endDate')}
                        className="mt-1 p-2 bg-zinc-100 rounded-xl border-none"
                    />
                </div>
                <button type="submit" className="bg-primary-900 text-white font-semibold py-2 px-6 rounded-full text-sm">
                    Filtrar
                </button>
            </form>

            <div className="bg-white p-4 rounded-2xl shadow-sm">
                <table className="w-full text-left table-fixed">
                    <thead>
                        <tr className="border-b-2 border-zinc-200">
                            <th className="p-4 font-semibold">ID da sessão</th>
                            <th className="p-4 font-semibold">Título (Simulado)</th>
                            <th className="p-4 font-semibold">Tags</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data?.posts?.map(record => (
                            <tr key={record.id} className="border-b border-zinc-200 last:border-b-0">
                                <td className="p-4 text-zinc-600">#{record.id}</td>
                                <td className="p-4 font-semibold">{record.title}</td>
                                <td className="p-4 text-zinc-500 text-sm">{record.tags.join(', ')}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}