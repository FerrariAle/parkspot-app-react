import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from '../context/AuthContext';
import { useMemo } from "react";
import { subDays, startOfDay, endOfDay, startOfMonth, endOfMonth } from 'date-fns';
import KPIWidget from '../components/KPIWidget';
import AnalyticsChart from "../components/AnalyticsChart";

const PERIOD_OPTIONS = [
    { key: 'today', label: 'Hoje' },
    { key: 'last7days', label: 'Últimos 7 dias' },
    { key: 'last30days', label: 'Últimos 30 dias' },
];

const fetchAllHistory = async (token) => {
    const response = await fetch('https://dummyjson.com/posts?limit=150', {
        headers: { 'Authorization': `Bearer ${token}` },
    });
    if (!response.ok) throw new Error('Falha ao buscar o histórico.');
    return response.json();
};

export default function AnalyticsPage() {
    const { token } = useAuth();
    const [searchParams, setSearchParams] = useSearchParams();
    const activePeriod = searchParams.get('period') || PERIOD_OPTIONS[1].key;

    const { data: allHistoryData, status, error } = useQuery({
        queryKey: ['fullHistory', token],
        queryFn: () => fetchAllHistory(token),
        enabled: !!token,
    });

    const { filteredData, kpis } = useMemo(() => {
        if (!allHistoryData?.posts) {
            return { filteredData: [], kpis: { totalRevenue: 0, totalVehicles: 0 } };
        }

        const now = new Date();
        let startDate;

        if (activePeriod === 'today') {
            startDate = startOfDay(now);
        } else if (activePeriod === 'last7days') {
            startDate = startOfDay(subDays(now, 6));
        } else if (activePeriod === 'last30days') {
            startDate = startOfDay(subDays(now, 29));
        }

        const endDate = endOfDay(now);

        const dataWithDates = allHistoryData.posts.map((posts, index) => ({
            ...posts,
            date: subDays(now, allHistoryData.posts.length - 1 - index)
        }));

        const filteredData = dataWithDates.filter(post =>
            post.date >= startDate && post.date <= endDate
        )

        const totalVehicles = filteredData.length;
        const totalRevenue = filteredData.reduce((sum, post) => sum + (post.reactions?.likes || 0), 0) * 10;

        return { filteredData, kpis: { totalRevenue, totalVehicles } };
    }, [allHistoryData, activePeriod]);


    const handlePeriodChange = (periodKey) => {
        setSearchParams({ period: periodKey })
    }

    if (status === 'pending') return <p>Carregando dados de análise...</p>
    if (status === 'error') return <p className="text-red-500">Erro: {error.message}</p>

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-zinc-800">Análise e Relatórios</h1>

            <div className="flex items-center gap-2 p-1 bg-zinc-200 rounded-full">
                {PERIOD_OPTIONS.map(option => (
                    <button
                        key={option.key}
                        onClick={() => handlePeriodChange(option.key)}
                        className={`px-6 py-2 text-sm font-semibold rounded-full transition-colors ${activePeriod === option.key
                            ? 'bg-white text-primary-900 shadow'
                            : 'text-zinc-600 hover:bg-zinc-300/50'
                            }`}
                    >
                        {option.label}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <KPIWidget title="Faturamento do Período" value={`R$ ${kpis.totalRevenue.toLocaleString('pt-BR')}`} />
                <KPIWidget title="Veículos Atendidos" value={kpis.totalVehicles} />
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm flex justify-center">
                {filteredData.length > 0 ? (
                    <AnalyticsChart data={filteredData} />
                ) : (
                    <div className="text-center py-10">
                        <h3 className="text-lg font-semibold text-zinc-700">Sem dados para exibir</h3>
                        <p className="text-zinc-500">Não há transações no período selecionado.</p>
                    </div>
                )}
            </div>
        </div>
    )
}