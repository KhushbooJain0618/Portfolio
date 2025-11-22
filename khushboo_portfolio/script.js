// Select all sections
const sections = document.querySelectorAll("section");

// Initialize IntersectionObserver for scroll-based animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // When the section enters the viewport, animate the section
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0px)";
      entry.target.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";  // Added transition for smooth effect
    }
  });
}, { threshold: 0.1 });

// Set initial styles and observe each section
sections.forEach(section => {
  section.style.opacity = 0;
  section.style.transform = "translateY(50px)";
  section.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";  // Smooth transition on load
  observer.observe(section);
});

// Theme toggle functionality
document.getElementById("toggle-theme").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  const icon = document.querySelector("#toggle-theme i");
  icon.classList.toggle("fa-moon");
  icon.classList.toggle("fa-sun");
});

const cursor = document.querySelector('.custom-cursor');

window.addEventListener('mousemove', e => {
  gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.2, ease: "power3.out" });
});

// Make cursor grow when hovering interactive elements
const hoverTargets = document.querySelectorAll('a, button, .magnetic-btn, .project-card');

hoverTargets.forEach(target => {
  target.addEventListener('mouseenter', () => {
    cursor.classList.add('hovering');
  });
  target.addEventListener('mouseleave', () => {
    cursor.classList.remove('hovering');
  });
});