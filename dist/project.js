addEventListener("DOMContentLoaded", async () => {
    const id = new URLSearchParams(location.search).get("id");
    const response = await fetch("data/projects.json");
    const projects = await response.json();
    const project = projects.find((project) => project.id === Number(id));
    const title = document.getElementById("name");
    title.innerHTML = project.name;
    const loc = document.getElementById("location");
    loc.innerHTML = project.location;
    const description = document.getElementById("desc");
    description.innerHTML = project.description;
    const image = document.getElementById("image");
    image.setAttribute("src", project.image);
    image.setAttribute("alt", project.name);
    const size = document.getElementById("size");
    size.innerHTML = project.area;
});
export {};
