// src/api/projects.js
const API_URL = "http://localhost:8080/api/projects";

/**
 * GET /api/projects
 * Devuelve un array con todos los proyectos.
 */
export async function getAllProjects() {
    const res = await fetch(API_URL);
    if (!res.ok) {
        const text = await res.text();
        throw new Error(`Error al obtener proyectos: ${res.status} ${text}`);
    }
    return await res.json();
}

/**
 * GET /api/projects/:id
 * Devuelve el proyecto con el id especificado.
 */
export async function getProjectById(id) {
    const res = await fetch(`${API_URL}/${id}`);
    if (res.status === 404) {
        // Devuelve null si no existe (puedes lanzar si prefieres)
        return null;
    }
    if (!res.ok) {
        const text = await res.text();
        throw new Error(`Error al obtener proyecto ${id}: ${res.status} ${text}`);
    }
    return await res.json();
}

/**
 * POST /api/projects
 * Crea un nuevo proyecto. `project` debe ser un objeto compatible con la API.
 */
export async function createProject(project) {
    const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(project),
    });

    if (!res.ok) {
        const body = await res.json().catch(() => ({ message: "Error desconocido" }));
        throw new Error(body.error || body.message || `Error al crear el proyecto (${res.status})`);
    }
    return await res.json();
}

/**
 * PUT /api/projects/:id
 * Actualiza el proyecto con el id especificado.
 * `project` debe contener los campos a actualizar (name, description, status, manager).
 */
export async function updateProject(id, project) {
    const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(project),
    });

    if (res.status === 404) {
        return null; // recurso no encontrado
    }
    if (!res.ok) {
        const body = await res.json().catch(() => ({ message: "Error desconocido" }));
        throw new Error(body.error || body.message || `Error al actualizar el proyecto (${res.status})`);
    }
    return await res.json();
}

/**
 * DELETE /api/projects/:id
 * Elimina el proyecto con el id especificado.
 * Devuelve true si se eliminó, false si no existía.
 */
export async function deleteProject(id) {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });

    if (res.status === 404) {
        return false; // no existía
    }
    if (res.status === 204) {
        return true; // eliminado correctamente
    }
    if (!res.ok) {
        const text = await res.text();
        throw new Error(`Error al eliminar el proyecto ${id}: ${res.status} ${text}`);
    }

    // Por seguridad, si responde 200 con body:
    return true;
}
