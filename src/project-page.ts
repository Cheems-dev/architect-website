import { loadProjects } from "./projects.js";

addEventListener("DOMContentLoaded", async() => {

    const projects = await loadProjects();
    const all = document.getElementById("all-filter") as HTMLElement;
    const resident = document.getElementById("residence-filter") as HTMLElement;
    const commercial = document.getElementById("commercial-filter") as HTMLElement;

    let filter = "all";
    all.addEventListener("click", () => {
        filter = "all";
        all.classList.add("active");
        resident.classList.remove("active");
        commercial.classList.remove("active");
        showProjects();
    })
    resident.addEventListener("click", () => {
        filter = "residential";
        resident.classList.add("active");
        all.classList.remove("active");
        commercial.classList.remove("active");
        showProjects();
    })
    commercial.addEventListener("click", () => {
        filter = "commercial";
        commercial.classList.add("active");
        all.classList.remove("active");
        resident.classList.remove("active");
        showProjects();
    })

    function showProjects() {

        const projectcontainer = document.getElementById("grid-projects") as HTMLElement

        const filteredProjects = filter === "all"
            ? projects
            : projects.filter(project => project.category === filter);

        projectcontainer.innerHTML = "";

        filteredProjects.forEach((ProjectData) => {

            const project = document.createElement("div");
            project.classList.add("project-card");
            project.setAttribute(`onclick`, `location.href='projekt.html?id=${ProjectData.id}'`);
            project.innerHTML = `
                  <img
           src="${ProjectData.image}"
           alt="${ProjectData.name}"
         loading="lazy"
         decoding="async"
        >
            
            <div class="card-content">
                <p class="head">${ProjectData.name}</p>
                <p class="loc">
                    <img src="images/location.svg" alt="location">
                    ${ProjectData.location}
                </p>
                <p class="desc">
                    ${ProjectData.description}
        `
            projectcontainer.appendChild(project);
        });
    }
    showProjects();


})