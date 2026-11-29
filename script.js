const heading = document.getElementById("home-heading");

heading.textContent = "Welcome to my Portfolio!";

const button = document.getElementById("project-button");

button.addEventListener("click", function() {
    document.getElementById("projects").scrollIntoView({
    behavior: "smooth"});
});

const project1 = {
    name: "Chi-Forest Vending Machine Application",
    year: 2026,
    completed: true,
    tools: ["AI", "Canva", "Data"]
};

const project2={
    name: "Emotional Robot (Emobot)",
    year: 2025,
    completed: true,
    tools : ["Python", "AI", "Robotics"]
};

console.log(project1.name);
console.log(project1.tools);
console.log(project2.name);
console.log(project2.tools);

const cards = document.querySelectorAll(".project-card");

cards.forEach(function(card) {
    card.addEventListener("click", function() {
        const description = card.querySelector(".project-description");
        description.hidden = !description.hidden;
    });
});

function displayProject(projectName, projectYear) {
    console.log(projectName, " - ", projectYear);
}

displayProject("Chi-Forest Vending Machine Application", 2026);
displayProject("Emotional Robot (Emobot)", 2025);
