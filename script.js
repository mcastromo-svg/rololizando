// =====================================
// SCROLL ANIMATION
// STORY + HISTORY TIMELINE
// =====================================

const storyBlocks = document.querySelectorAll('.story-block');
const timelineItems = document.querySelectorAll('.timeline-item');

function revealElements(elements){

    elements.forEach(element => {

        const top = element.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){

            element.classList.add("active");

        }

    });

}

window.addEventListener("scroll", () => {

    revealElements(storyBlocks);

    revealElements(timelineItems);

});

// Ejecutar también al cargar la página
revealElements(storyBlocks);
revealElements(timelineItems);

// ===============================
// FLIP CARDS ESTABLE (SIN BUGS)
// ===============================
document.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll(".flip-card").forEach(card => {

        card.addEventListener("click", () => {
            card.classList.toggle("active");
        });

    });

});

// LUZ // 
document.querySelectorAll(".card").forEach(card => {

    card.addEventListener("mousemove", e => {
        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty("--x", x + "px");
        card.style.setProperty("--y", y + "px");
    });

});

/* ============================= */
/* FITNESS EXPANDABLE CARDS */
/* ============================= */

const fitnessCards = document.querySelectorAll('.fitness-card');

fitnessCards.forEach(card => {

    card.addEventListener('click', () => {

        card.classList.toggle('active');

    });

});