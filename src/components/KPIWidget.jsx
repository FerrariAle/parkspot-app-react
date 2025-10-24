export default function KPIWidget({ title, value }) {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h2 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider">
                {title}
            </h2>
            <p className="text-4xl font-bold mt-2 text-zinc-800">
                {value}
            </p>
        </div>
    );
}