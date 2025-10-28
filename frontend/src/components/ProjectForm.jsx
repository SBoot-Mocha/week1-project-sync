import { useState, useEffect } from "react";

export default function ProjectForm({ onSave, editingProject, onCancel }) {
    // Estado local para los campos del formulario
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        status: "EN_PROGRESO",
        manager: "",
    });

    // ✅ Cada vez que cambie el proyecto en edición, se actualiza el formulario
    useEffect(() => {
        if (editingProject) {
            setFormData({
                name: editingProject.name || "",
                description: editingProject.description || "",
                status: editingProject.status || "EN_PROGRESO",
                manager: editingProject.manager || "",
            });
        } else {
            setFormData({
                name: "",
                description: "",
                status: "EN_PROGRESO",
                manager: "",
            });
        }
    }, [editingProject]);

    // 🔹 Actualiza los valores al escribir
    function handleChange(e) {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    }

    // 🔹 Maneja el envío (crear o actualizar)
    async function handleSubmit(e) {
        e.preventDefault();
        await onSave(formData); // llama la función del padre
        setFormData({
            name: "",
            description: "",
            status: "EN_PROGRESO",
            manager: "",
        }); // limpia
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-gray-50 border border-gray-200 rounded-xl p-5 mb-6 shadow-sm"
        >
            <h2 className="text-xl font-semibold mb-4 text-gray-700">
                {editingProject ? "✏️ Editar Proyecto" : "➕ Nuevo Proyecto"}
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
                {/* Nombre */}
                <div>
                    <label className="block text-sm font-medium text-gray-600">Nombre del Proyecto</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full border rounded-lg p-2 mt-1 focus:outline-none focus:ring focus:ring-blue-300"
                    />
                </div>

                {/* Responsable */}
                <div>
                    <label className="block text-sm font-medium text-gray-600">Responsable</label>
                    <input
                        type="text"
                        name="manager"
                        value={formData.manager}
                        onChange={handleChange}
                        required
                        className="w-full border rounded-lg p-2 mt-1 focus:outline-none focus:ring focus:ring-blue-300"
                    />
                </div>

                {/* Estado */}
                <div>
                    <label className="block text-sm font-medium text-gray-600">Estado</label>
                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-2 mt-1 focus:outline-none focus:ring focus:ring-blue-300"
                    >
                        <option value="EN_PROGRESO">En progreso</option>
                        <option value="FINALIZADO">Finalizado</option>
                        <option value="PENDIENTE">Pendiente</option>
                        <option value="CANCELADO">Cancelado</option>
                    </select>
                </div>

                {/* Descripción */}
                <div>
                    <label className="block text-sm font-medium text-gray-600">Descripción</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                        className="w-full border rounded-lg p-2 mt-1 focus:outline-none focus:ring focus:ring-blue-300 h-24"
                    />
                </div>
            </div>

            <div className="flex justify-end gap-2 mt-5">
                {editingProject && (
                    <button
                        type="button"
                        onClick={onCancel}
                        className="px-4 py-2 rounded-lg bg-gray-300 text-gray-700 hover:bg-gray-400"
                    >
                        Cancelar
                    </button>
                )}
                <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                >
                    {editingProject ? "Guardar Cambios" : "Crear Proyecto"}
                </button>
            </div>
        </form>
    );
}
