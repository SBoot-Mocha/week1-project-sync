function ProjectList({ projects, onEdit, onDelete }) {
    if (projects.length === 0) return <p className="text-gray-500 text-center">No hay proyectos aún.</p>;

    return (
        <div className="overflow-x-auto">
            <table className="w-full border-collapse border rounded-lg">
                <thead className="bg-blue-600 text-white">
                    <tr>
                        <th className="p-2 text-left">Nombre</th>
                        <th className="p-2 text-left">Estado</th>
                        <th className="p-2 text-left">Responsable</th>
                        <th className="p-2 text-left">Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {projects.map((p) => (
                        <tr key={p.id} className="border-b hover:bg-gray-50">
                            <td className="p-2">{p.name}</td>
                            <td className="p-2">{ p.status == "PENDIENTE" ? "Pendiente" : p.status == "EN_PROGRESO" ? "En Progreso" : p.status == "FINALIZADO" ? "Finalizado" : "Cancelado"}</td>
                            <td className="p-2">{p.manager}</td>
                            <td className="p-2">
                                <button
                                    onClick={() => onEdit(p)}
                                    className="bg-yellow-400 text-white px-3 py-1 rounded mr-2 hover:bg-yellow-500"
                                >
                                    Editar
                                </button>
                                <button
                                    onClick={() => onDelete(p.id)}
                                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                                >
                                    Eliminar
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ProjectList;
