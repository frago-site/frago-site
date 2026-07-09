// ===========================
// FUNCIONALIDADES DO SITE
// ===========================

// Smooth scroll para links de navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Manipulação do formulário de contato
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Capturar dados do formulário
        const formData = new FormData(this);
        const nome = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const mensagem = this.querySelector('textarea').value;

        // Simular envio (em produção, isso seria enviado para um servidor)
        console.log('Formulário enviado:', {
            nome: nome,
            email: email,
            mensagem: mensagem
        });

        // Feedback visual
        const button = this.querySelector('button');
        const originalText = button.textContent;
        button.textContent = 'Mensagem Enviada!';
        button.style.backgroundColor = '#a89888';

        // Resetar formulário
        this.reset();

        // Restaurar botão após 2 segundos
        setTimeout(() => {
            button.textContent = originalText;
            button.style.backgroundColor = '';
        }, 2000);

        // Alternativa: Enviar por email usando serviço externo (descomente se tiver um backend)
        // sendEmailViaService(nome, email, mensagem);
    });
}

// Função para adicionar animação ao scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Aplicar animação aos cards de coleção
document.querySelectorAll('.colecao-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Aplicar animação aos valores
document.querySelectorAll('.valor').forEach(valor => {
    valor.style.opacity = '0';
    valor.style.transform = 'translateY(20px)';
    valor.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(valor);
});

// Adicionar classe ativa ao link de navegação conforme scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Log de inicialização
console.log('Fragô - Crochê é Identidade. Site carregado com sucesso!');
