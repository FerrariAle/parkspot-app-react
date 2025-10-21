import { useState, useEffect, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import VehicleCard from "../components/VehicleCard";
import Modal from "../components/Modal";

const fetchVehicles = async (token) => {
    const response = await fetch('https://dummyjson.com/users?limit=15', {
        headers: { 'Authorization': `Bearer ${token}` },
    });
    if (!response.ok) throw new Error("Falha ao buscar veículos no pátio.");
    return response.json();
};

const checkInVehicle = async ({ token, plate }) => {
    console.log("Registrando entrada para a placa", plate);
    const response = await fetch('https://dummyjson.com/users/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({
            firstName: plate,
            lastName: 'Entrada'
        })
    });
    if (!response.ok) throw new Error("Falha ao registrar a entrada.");
    return response.json();
}

export default function PatioPage() {
    const [isCheckInModalOpen, setIsCheckInModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentTime, setCurrentTime] = useState(new Date());

    const { token } = useAuth();
    const queryClient = useQueryClient();
    const { register, handleSubmit, reset } = useForm();

    const { data, status, error } = useQuery({
        queryKey: ['vehicles', token],
        queryFn: () => fetchVehicles(token),
        enabled: !!token,
    });

    const checkInMutation = useMutation({
        mutationFn: checkInVehicle,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['vehicles'] });
            setIsCheckInModalOpen(false);
            reset();
        },
        onError: (err) => {
            alert(`Erro no check-in: ${err.message}`);
        }
    });

    const onCheckInSubmit = (formData) => {
        checkInMutation.mutate({ token, plate: formData.plate });
    }

    useEffect(() => {
        const timerId = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);
        return () => clearInterval(timerId);
    }, []);

    const filteredVehicles = useMemo(() => {
        if (!data?.users) return [];
        return data.users.filter(vehicle =>
            vehicle.id.toString().includes(searchTerm)
        );
    }, [data, searchTerm]);

    if (status === 'pending') return <p>Carregando pátio...</p>
    if (status === 'error') return <p className="text-red-500">Erro: {error.message}</p>

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Pátio Virtual</h1>
                <button onClick={() => setIsCheckInModalOpen(true)} className="bg-primary-900 text-white font-bold py-2 px-6 rounded-full text-sm hover:bg-primary-800">
                    Nova Entrada
                </button>
            </div>

            <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar por placa (ID)..."
                className="w-full max-w-sm p-3 bg-white border-none rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredVehicles.map(vehicle => (
                    <VehicleCard key={vehicle.id} vehicle={vehicle} currentTime={currentTime} onClick={() => console.log('Check-out para o veículo:', vehicle.id)} />
                ))}
            </div>

            <Modal
                isOpen={isCheckInModalOpen}
                onClose={() => setIsCheckInModalOpen(false)}
                title="Registrar Nova Entrada"
            >
                <form onSubmit={handleSubmit(onCheckInSubmit)} className="space-y-4">
                    <div>
                        <label htmlFor="plate" className="block text-sm font-medium text-zinc-700">Placa do Veículo</label>
                        <input
                            type="text"
                            id="plate"
                            {...register('plate', { required: 'A placa é obrigatória.' })}
                            className="mt-1 block w-full px-3 py-2 bg-zinc-100 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-primary-500"
                            placeholder="ABC-1234"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={checkInMutation.isPending}
                        className="w-full py-3 mt-2 rounded-full font-bold text-white bg-primary-900 hover:bg-primary-800 disabled:bg-zinc-400"
                    >
                        {checkInMutation.isPending ? 'Registrando...' : 'Confirmar Entrada'}
                    </button>
                </form>
            </Modal>
        </div>
    )
}