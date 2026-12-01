// ==========================================
// 1. PROJECT INFORMATION
// ==========================================

const projects = {

    vending: {
        category: "AI & Technology · Software Product Concept",

        title: "Smart Vending Machine Intelligence Upgrade",

        summary:
            "An intelligent vending experience connecting beverage discovery, AI-powered recommendations, and inventory management for Chi Forest.",

        overview:
            "This project proposes an intelligent vending machine application for Chi Forest, targeting XJTLU students, university staff, and vending machine operators. Customers can search for their preferred drinks, locate nearby vending machines that have them in stock, and reserve beverages for later collection. The application also provides drink information, such as sugar content, and AI-powered beverage recommendations. For operators, the system provides low-stock notifications and sales statistics to support inventory monitoring and restocking decisions.",

        contribution:
            "Contributed to the product's branding and user research by designing the Forest Flow logo, conducting user interviews to identify vending machine pain points, and recruiting app testers to evaluate usability. Collected, analyzed, and summarized user feedback into actionable insights for the development team to guide subsequent improvements. Additionally, developed the project's Demo Day presentation and led the production of its promotional video, overseeing creative direction, filming, and video editing to communicate the app's key features and user experience.",

        tools: [
            "Canva",
            "Logo Design",
            "User Research",
            "User Interviews",
            "Usability Testing",
            "Feedback Analysis",
            "Video Production",
            "Video Editing",
            "Creative Direction"
        ],

        outcome:
            "The proposed solution aims to improve beverage availability, simplify drink discovery, reduce uncertainty around stock availability, and help operators manage vending machine inventory more efficiently."
    },


    emobot: {
        category: "Robotics & AI · Product Design",

        title: "Emotional Recognition & Interaction Robot (Emobot)",

        summary:
            "A compact desktop companion robot designed to support children's learning, conversations, and emotional wellbeing.",

        overview:
            "Emobot is a desktop-sized companion robot designed primarily for children. The concept aims to provide companionship and interactive support when children feel lonely, need advice, or want someone to talk to. Emobot is envisioned as a friendly companion that can teach children, cheer them up when they feel sad, offer guidance, and engage them in conversations.",

        contribution:
            "I contributed to the robot's physical product design by determining its dimensions, measurements, and overall shape to establish a suitable desktop-sized form. I also contributed ideas to the team's concept development and served as one of the main presenters, communicating the product concept and design decisions through presentations.",

        tools: [
            "Product Design",
            "Concept Development",
            "Dimensional Planning",
            "Presentation Design"
        ],

        outcome:
            "The project developed a child-oriented desktop companion concept focused on combining interaction, learning, and emotional support in an approachable physical product."
    },


    council: {
        category: "AI & Technology · Decision Support",

        title: "Council: AI Advisory Board for Decision-Making",

        summary:
            "A multi-perspective AI advisory concept that brings four virtual advisors together to examine decisions before delivering a final verdict.",

        overview:
            "Council is an AI-powered decision-support concept designed for individuals who are uncertain about a decision and want guidance. It features four AI advisors that examine a user's situation from different perspectives. The advisors may agree or disagree with one another, allowing users to consider multiple viewpoints. After their discussions, the system provides one final verdict to help the user make a more informed decision.",

        contribution:
            "I was responsible for creating the project's presentation slides using Canva. I developed the visual presentation materials to communicate the product concept, explain its four-advisor approach, and present the overall decision-making experience.",

        tools: [
            "Canva",
            "Presentation Design",
            "Visual Communication",
            "Concept Presentation"
        ],

        outcome:
            "The project presents a multi-advisor approach to AI-assisted decision-making, aiming to help users consider different perspectives before reaching a conclusion."
    },


    climate: {
        category: "Data Science · Predictive Analysis",

        title: "Modeling Global Warming Trends for Sustainable Development",

        summary:
            "A Python-based data analysis project using historical weather data from multiple cities to estimate future weather conditions and interpret trends.",

        overview:
            "This project explored weather patterns across several cities using historical weather data collected over the preceding months. Python in Jupyter Notebook was used to process and analyze the collected data, generate predictions of future weather conditions for multiple cities, and visualize the analytical findings. The results were then examined to draw conclusions related to weather trends and sustainable development.",

        contribution:
            "I used Python in Jupyter Notebook to work with the collected weather datasets, perform data analysis, generate weather predictions for several cities, and interpret the results. I also examined the findings and developed conclusions based on the analysis.",

        tools: [
            "Python",
            "Jupyter Notebook",
            "Data Analysis",
            "Data Visualization",
            "Predictive Analysis"
        ],

        outcome:
            "The project produced weather predictions and analytical findings across multiple cities, providing a basis for interpreting weather patterns and discussing their relevance to sustainable development."
    }

};



// ==========================================
// 2. ELEMENT REFERENCES
// ==========================================

const projectDetails = document.getElementById("project-details");

const detailsCategory = document.getElementById("details-category");
const detailsTitle = document.getElementById("details-title");
const detailsSummary = document.getElementById("details-summary");

const detailsOverview = document.getElementById("details-overview");
const detailsContribution = document.getElementById("details-contribution");
const detailsContributionLabel = document.getElementById("details-contribution-label");
const detailsTools = document.getElementById("details-tools");
const detailsOutcome = document.getElementById("details-outcome");

const projectGallery = document.getElementById("project-gallery");

const detailButtons = document.querySelectorAll("[data-open-project]");

const closeDetailsButton = document.querySelector(".details-close");

const galleryButtons = document.querySelectorAll("[data-scroll]");



// ==========================================
// 3. OPEN PROJECT DETAILS
// ==========================================

function openProject(projectId) {

    const project = projects[projectId];

    // Check whether the selected project exists.
    if (!project || !projectDetails) {
        return;
    }

    // Insert project information.
    detailsCategory.textContent = project.category;

    detailsTitle.textContent = project.title;

    detailsSummary.textContent = project.summary;

    detailsOverview.textContent = project.overview;

    detailsContribution.textContent = project.contribution;

    detailsOutcome.textContent = project.outcome;

    detailsContributionLabel.textContent = "My contribution";


    // Clear previous technology tags.
    detailsTools.replaceChildren();


    // Create technology tags.
    project.tools.forEach(function(tool) {

        const tag = document.createElement("span");

        tag.classList.add("skills-tag");

        tag.textContent = tool;

        detailsTools.appendChild(tag);

    });


    // Display the details panel.
    projectDetails.hidden = false;


    // Update accessibility states.
    detailButtons.forEach(function(button) {

        const isSelected =
            button.dataset.openProject === projectId;

        button.setAttribute(
            "aria-expanded",
            String(isSelected)
        );

    });


    // Scroll to the expanded details panel.
    projectDetails.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

}



// ==========================================
// 4. CLOSE PROJECT DETAILS
// ==========================================

function closeProjectDetails() {

    if (!projectDetails) {
        return;
    }

    projectDetails.hidden = true;


    // Reset all project buttons.
    detailButtons.forEach(function(button) {

        button.setAttribute("aria-expanded", "false");

    });

}



// ==========================================
// 5. PROJECT BUTTON EVENT LISTENERS
// ==========================================

detailButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const projectId = button.dataset.openProject;

        // Close the panel if the same project is already open.
        const sameProjectIsOpen =
            !projectDetails.hidden &&
            detailsTitle.textContent === projects[projectId]?.title;

        if (sameProjectIsOpen) {

            closeProjectDetails();

        } else {

            openProject(projectId);

        }

    });

});



// ==========================================
// 6. CLOSE BUTTON EVENT LISTENER
// ==========================================

if (closeDetailsButton) {

    closeDetailsButton.addEventListener(
        "click",
        closeProjectDetails
    );

}



// ==========================================
// 7. HORIZONTAL GALLERY NAVIGATION
// ==========================================

galleryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        if (!projectGallery) {
            return;
        }

        // Determine scroll direction.
        const direction =
            button.dataset.scroll === "next" ? 1 : -1;

        // Calculate scrolling distance.
        const scrollDistance =
            projectGallery.clientWidth * 0.75;

        // Scroll the gallery.
        projectGallery.scrollBy({

            left: scrollDistance * direction,

            behavior: "smooth"

        });

    });

});



// ==========================================
// 8. HOME BUTTON NAVIGATION
// ==========================================

const projectButton = document.getElementById("project-button");

if (projectButton) {

    projectButton.addEventListener("click", function() {

        const projectsSection =
            document.getElementById("projects");

        if (projectsSection) {

            projectsSection.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        }

    });

}



// ==========================================
// 9. KEYBOARD INTERACTION
// ==========================================

document.addEventListener("keydown", function(event) {

    // Close project details using Escape.
    if (
        event.key === "Escape" &&
        projectDetails &&
        !projectDetails.hidden
    ) {

        closeProjectDetails();

    }

});



// ==========================================
// END OF SCRIPT
// ==========================================
