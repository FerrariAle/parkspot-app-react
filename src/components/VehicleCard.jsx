import { formatDistanceStrict, format } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function VehicleCard({ vehicle, currentTime, onClick }) {
    const entryTime = new Date(vehicle.birthDate);

    entryTime.setHours(vehicle.id % 24, 0, 0, 0);

    const elapsedTime = formatDistanceStrict(entryTime, currentTime, {
        locale: ptBR,
        addSuffix: true,
    });

    return (
        <button
            onClick={onClick}
            className="bg-white p-6 rounded-2xl shadow-sm text-left w-full hover:shadow-md hover:-translate-y-1 transition-all"
        >
            <div className="flex justify-between items-start">
                <p className="text-xl font-bold text-zinc-800">Placa: {vehicle.id}</p>

                <div className="flex items-center gap-2">
                    <span className="h-3 w-3 bg-success rounded-full"></span>
                    <span className="text-xs font-semibold text-success">Ativo</span>
                </div>
            </div>

            <div className="mt-4">
                <p className="text-sm text-zinc-500">Hora de Entrada:</p>
                <p className="font-semibold">{format(entryTime, 'HH:mm:ss')}</p>
            </div>

            <div className="mt-2">
                <p className="text-sm text-zinc-500">Tempo Decorrido:</p>
                <p className="font-semibold text-primary-900">{elapsedTime}</p>
            </div>
        </button>
    )
}