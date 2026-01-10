// main.js for shared JS functionality (if needed)

// Responsive nav burger menu
document.addEventListener('DOMContentLoaded', function () {
	const navToggle = document.getElementById('nav-toggle');
	const navLinks = document.getElementById('nav-links');
	if (navToggle && navLinks) {
		navToggle.addEventListener('click', function () {
			// Toggle Bootstrap display helper
			navLinks.classList.toggle('d-none');
		});
	}
});
