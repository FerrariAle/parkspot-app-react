import { useSearchParams } from "react-router-dom";

const PERIOD_OPTIONS = [
    { key: 'today', label: 'Hoje' },
    { key: 'last7days', label: 'Últimos 7 dias' },
    { key: 'last30days', label: 'Últimos 30 dias' },
];

export default function AnalyticsPage() {

    const [searchParams, setSearchParams] = useSearchParams();
    const activePeriod = searchParams.get('period') || PERIOD_OPTIONS[1].key;

    const handlePeriodChange = (periodKey) => {
        setSearchParams({ period: periodKey })
    }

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

            <div className="mt-8">
                <p>Dados para o período selecionado (<strong>{activePeriod}</strong>) aparecerão aqui.</p>
            </div>
        </div>
    )
}