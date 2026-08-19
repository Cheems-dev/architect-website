export async function loadProjects() {
    const response = await fetch("/data/projects.json");
    const projects = await response.json();
    return projects;
}
