/**
 * script.js - Portfolio Website Scripts
 * Adds smooth scrolling and placeholder for future interactivity.
 */

/**
 * Enables smooth scrolling for navigation links.
 */
function enable_smooth_scrolling() {
    const nav_links = document.querySelectorAll('nav a[href^="#"]');
    nav_links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target_id = this.getAttribute('href').substring(1);
            const target_section = document.getElementById(target_id);
            if (target_section) {
                target_section.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    enable_smooth_scrolling();
    // Placeholder: Add more interactivity as needed
}); 