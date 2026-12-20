// Closes the mobile menu after a link is chosen. The site works without this script.
const toggle = document.getElementById('nav-toggle');
document.querySelectorAll('.nav a').forEach((link) => {
  link.addEventListener('click', () => { toggle.checked = false; });
});
