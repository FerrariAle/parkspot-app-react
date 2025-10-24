// src/components/AnalyticsChart.jsx
import { useMemo } from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';
// 1. Importar a função de formatação de data
import { format } from 'date-fns';

export default function AnalyticsChart({ data }) {

    const chartData = useMemo(() => {
        if (!data || data.length === 0) {
            return [];
        }

        // 2. Raciocínio (Agregação por Data Real):
        //    Agrupamos as transações por dia e somamos o faturamento.
        const dailyRevenue = data.reduce((acc, transaction) => {
            // 'transaction.date' agora é um objeto Date válido.
            // Usamos 'format' para criar uma chave única para cada dia (ex: "2023-10-27").
            const day = format(transaction.date, 'yyyy-MM-dd');
            const revenue = (transaction.reactions?.likes || 0) * 10;

            if (!acc[day]) {
                acc[day] = 0;
            }
            acc[day] += revenue;
            return acc;
        }, {});

        // 3. Raciocínio (Transformação para Recharts):
        //    Transformamos o objeto em um array, agora usando as datas reais.
        return Object.keys(dailyRevenue)
            .sort((a, b) => new Date(a) - new Date(b)) // Garante a ordem cronológica
            .map(dateStr => ({
                // 'name' será o rótulo do eixo X, formatado como "dia/mês".
                name: format(new Date(dateStr), 'dd/MM'),
                faturamento: dailyRevenue[dateStr],
            }));

    }, [data]);

    return (
        // 4. 'ResponsiveContainer' é a chave para o gráfico se ajustar ao container.
        <ResponsiveContainer width="100%" height={400}>
            <LineChart
                data={chartData}
                // 5. Ajustamos a margem para dar espaço ao eixo Y.
                margin={{ top: 20, right: 30, left: 30, bottom: 5 }}
            >
                <CartesianGrid strokeDasharray="3 3" stroke="#e9e9e9" />

                {/* 6. Adicionamos 'dy' para afastar o texto do eixo X da linha. */}
                <XAxis dataKey="name" dy={5} />

                <YAxis tickFormatter={(value) => `R$${value}`} />

                <Tooltip
                    cursor={{ fill: 'rgba(18, 53, 36, 0.05)' }}
                    formatter={(value) => [`R$${value.toLocaleString('pt-BR')}`, 'Faturamento']}
                />

                <Line
                    type="monotone"
                    dataKey="faturamento"
                    stroke="#123524"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                />
            </LineChart>
        </ResponsiveContainer>
    );
}