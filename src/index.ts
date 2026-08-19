import { loadProjects } from "./projects.js";

addEventListener("DOMContentLoaded", async() => {

    const projects = await loadProjects();
    function showProjects() {

        const projectcontainer = document.getElementById("grid") as HTMLElement

        projectcontainer.innerHTML = "";

        projects.slice(0,4).forEach((ProjectData) => {


            const project = document.createElement("div");
            project.classList.add("project-card");
            project.setAttribute(`onclick`, `location.href='projekt.html?id=${ProjectData.id}'`);
            project.innerHTML = `
                             <img src="${ProjectData.image}" alt="${ProjectData.name}">
                     <div class="card-content">
                     <p class="head">${ProjectData.name}</p>
                     <p class="loc">
                         <img src="images/location.svg" alt="location">
                          ${ProjectData.location}
                     </p>
                         <p class="desc">
                            ${ProjectData.description}
                        </p>
                     </div>
        `
            projectcontainer.appendChild(project);

        });
    }
    showProjects();


})
