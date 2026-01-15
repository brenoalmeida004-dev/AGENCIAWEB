// SCROLL SUAVE AO CLICAR NO MENU
const linksMenu = document.querySelectorAll('.menu a');

linksMenu.forEach(link => {
    link.addEventListener('click', event => {
        event.preventDefault();

        const texto = link.textContent.toLowerCase();

        let section;

        if (texto === 'início') section = document.querySelector('.hero');
        if (texto === 'sobre') section = document.querySelector('.sobre');
        if (texto === 'serviços') section = document.querySelector('.servicos');
        if (texto === 'contato') section = document.querySelector('.contato');

        section.scrollIntoView({ behavior: 'smooth' });
    });
});


// ANIMAÇÃO SIMPLES AO SCROLL
const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.2
});

sections.forEach(section => {
    section.style.opacity = 0;
    section.style.transform = 'translateY(50px)';
    section.style.transition = '0.6s ease';
    observer.observe(section);
});


// ALERTA NO ENVIO DO FORMULÁRIO
const form = document.querySelector('form');

form.addEventListener('submit', event => {
    event.preventDefault();
    alert('Mensagem enviada com sucesso! 🚀');
    form.reset();
});
