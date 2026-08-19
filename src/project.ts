import {Project} from "./projects.js";

addEventListener("DOMContentLoaded", async() => {

    const id = new URLSearchParams(location.search).get("id");

    const response = await fetch("data/projects.json");
    const projects = await response.json();

    const project = projects.find(
        (project: Project) => project.id === Number(id)
    );


    const title = document.getElementById("name") as HTMLElement;
    title.innerHTML = project.name;
    const loc = document.getElementById("location") as HTMLElement;
    loc.innerHTML = project.location;
    const description = document.getElementById("desc") as HTMLElement;
    description.innerHTML = project.description;
    const image = document.getElementById("image") as HTMLElement;
    image.setAttribute("src", project.image);
    image.setAttribute("alt", project.name);
    const size = document.getElementById("size") as HTMLElement;
    size.innerHTML = project.area;

})