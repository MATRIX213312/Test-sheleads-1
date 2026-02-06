
const links = document.querySelectorAll('.go');
const about = document.getElementById('about-us');

links.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        about.scrollIntoView({ behavior: 'smooth' });
    });
});