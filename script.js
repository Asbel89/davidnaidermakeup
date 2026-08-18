const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.sobre-grid, .focus-card, .curso-inner, .fotografia-gallery, .contato-inner').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(el);
});

let lastScroll = 0;
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.nav');
    const currentScroll = window.scrollY;

    if (currentScroll > 100) {
        nav.style.padding = '1rem 3rem';
    } else {
        nav.style.padding = '1.5rem 3rem';
    }

    lastScroll = currentScroll;
});

const formEnsaio = document.getElementById('formEnsaio');
if (formEnsaio) {
    formEnsaio.addEventListener('submit', (e) => {
        e.preventDefault();

        const data = new FormData(formEnsaio);
        const nome = data.get('nome');
        const telefone = data.get('telefone');
        const email = data.get('email');
        const cidade = data.get('cidade');
        const tipo = data.get('tipo');
        const dataEnsaio = data.get('data');
        const local = data.get('local');
        const localDetalhe = data.get('localDetalhe');
        const estilo = data.get('estilo');
        const obs = data.get('obs');

        let msg = `Olá! Gostaria de agendar um ensaio.\n\n`;
        msg += `*Nome:* ${nome}\n`;
        msg += `*Telefone:* ${telefone}\n`;
        if (email) msg += `*E-mail:* ${email}\n`;
        msg += `*Cidade:* ${cidade}\n`;
        msg += `*Tipo de ensaio:* ${tipo}\n`;
        if (dataEnsaio) msg += `*Data pretendida:* ${dataEnsaio}\n`;
        msg += `*Possui local:* ${local}\n`;
        if (localDetalhe) msg += `*Local:* ${localDetalhe}\n`;
        if (estilo) msg += `*Estilo desejado:* ${estilo}\n`;
        if (obs) msg += `*Observações:* ${obs}\n`;

        const whatsappNumber = '5500000000000';
        const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
        window.open(url, '_blank');
    });
}
