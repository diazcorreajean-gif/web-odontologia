// Esperar a que el documento cargue completamente
document.addEventListener('DOMContentLoaded', () => {

    // 1. Efecto de Scroll para el Header
    // Hace que el menú cambie de color o sombreado al bajar
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '10px 10%';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        } else {
            header.style.padding = '20px 10%';
            header.style.backgroundColor = '#ffffff';
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        }
    });

    // 2. Animación de las Tarjetas de Servicio
    // Las tarjetas "aparecen" cuando el usuario llega a ellas
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });

    // 3. Alerta de Bienvenida Profesional (Opcional)
    console.log("Zipa Web Studio: Sitio de Odontología cargado correctamente.");
});