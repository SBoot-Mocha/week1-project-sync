// src/App.jsx
import { useEffect, useState } from "react";
import { getAllProjects, getProjectById, createProject, updateProject, deleteProject } from "./api/projects";
import ProjectForm from "./components/ProjectForm";
import ProjectList from "./components/ProjectList";

function App() {
    const [projects, setProjects] = useState([]); // lista local
    const [editingProject, setEditingProject] = useState(null); // proyecto en edición
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadProjects();
    }, []);

    // ─────────────── CARGAR LISTA ───────────────
    async function loadProjects() {
        setLoading(true);
        setError(null);
        try {
            const data = await getAllProjects();
            setProjects(data);
        } catch (err) {
            setError(err.message || "Error al cargar proyectos");
        } finally {
            setLoading(false);
        }
    }

    // ─────────────── CREAR ───────────────
    async function handleCreate(project) {
        setError(null);
        try {
            const newProject = await createProject(project);
            setProjects((prev) => [...prev, newProject]);
        } catch (err) {
            setError(err.message || "Error al crear proyecto");
        }
    }

    // ─────────────── ACTUALIZAR ───────────────
    async function handleUpdate(id, project) {
        setError(null);
        try {
            const updated = await updateProject(id, project);
            if (!updated) {
                setError("Proyecto no encontrado (al actualizar)");
                return;
            }
            setProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
            setEditingProject(null);
        } catch (err) {
            setError(err.message || "Error al actualizar proyecto");
        }
    }

    // ─────────────── GUARDAR (decide crear/actualizar) ───────────────
    async function handleSave(project) {
        if (editingProject) {
            await handleUpdate(editingProject.id, project);
        } else {
            await handleCreate(project);
        }
    }

    // ─────────────── BORRAR ───────────────
    async function handleDelete(id) {
        if (!confirm("¿Seguro que quieres eliminar este proyecto?")) return;
        setError(null);
        try {
            const deleted = await deleteProject(id);
            if (!deleted) {
                setError("Proyecto no encontrado (al eliminar)");
                return;
            }
            setProjects((prev) => prev.filter((p) => p.id !== id));
            // si estabas editando el mismo, cancelar
            if (editingProject && editingProject.id === id) {
                setEditingProject(null);
            }
        } catch (err) {
            setError(err.message || "Error al eliminar proyecto");
        }
    }

    // ─────────────── EDITAR: obtener por ID antes de editar ───────────────
    // Esto usa getProjectById para traer la versión más reciente del servidor.
    async function handleEdit(id) {
        setError(null);
        try {
            const project = await getProjectById(id);
            if (!project) {
                setError("Proyecto no encontrado");
                return;
            }
            setEditingProject(project);
            // el ProjectForm recibirá editingProject como props y mostrará los datos
        } catch (err) {
            setError(err.message || "Error al obtener proyecto");
        }
    }

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl p-6">
                <h1 className="text-3xl font-bold text-blue-600 mb-4 text-center">🚀 ProjectSync</h1>

                {error && <div className="bg-red-100 text-red-700 p-2 rounded mb-4">{error}</div>}

                <ProjectForm
                    onSave={handleSave}
                    editingProject={editingProject}
                    onCancel={() => setEditingProject(null)}
                />

                {loading ? (
                    <p className="text-center text-gray-500">Cargando proyectos...</p>
                ) : (
                    <ProjectList
                        projects={projects}
                        onEdit={(p) => handleEdit(p.id)}
                        onDelete={handleDelete}
                    />
                )}
            </div>
        </div>
    );
}

export default App;
