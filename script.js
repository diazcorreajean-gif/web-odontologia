// Desplazamiento suave al hacer clic en los enlaces
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Cambiar color del header al hacer scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        header.style.background = '#000000'; // Se oscurece al bajar
        header.style.padding = '0.5rem 5%';
    } else {
        header.style.background = 'rgba(26, 26, 26, 0.9)';
        header.style.padding = '1rem 5%';
    }
});