export interface Project {
    id: number;
    name: string;
    location: string;
    year: number;
    category: string;
    area: string;
    description: string;
    image: string;
}

export async function loadProjects() {
    const response = await fetch("/data/projects.json");

    const projects: Project[] = await response.json();

    return projects;
}