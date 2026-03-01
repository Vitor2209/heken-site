/**
 * HEKEN PERFORMANCE - Landing Page Script
 * Pure Vanilla JavaScript - No Frameworks
 */

// ============================================
// TRANSLATIONS
// ============================================
const translations = {
    pt: {
        header_cta: "Fale conosco",
        hero_headline_1: "Scale Demand.",
        hero_headline_2: "Build Predictable Sales.",
        hero_subheadline: "Transformamos investimento em marketing em vendas previsíveis no Brasil e no Reino Unido.",
        hero_cta_primary: "Falar com especialista no WhatsApp",
        hero_cta_secondary: "Ver como funciona",
        problems_title: "Você está investindo em anúncios… mas não está escalando?",
        problem_1_title: "Alto custo por lead",
        problem_1_desc: "Você gasta mais do que deveria para adquirir cada cliente potencial.",
        problem_2_title: "Leads desqualificados",
        problem_2_desc: "Seus leads não têm perfil ou interesse real no seu produto.",
        problem_3_title: "Falta de estratégia",
        problem_3_desc: "Campanhas sem direção clara e sem otimização contínua.",
        problem_4_title: "Resultados inconsistentes",
        problem_4_desc: "Um mês bom, outro ruim. Sem previsibilidade de receita.",
        problems_cta: "Resolver esses problemas agora",
        solutions_title: "Performance não é sorte. É estratégia.",
        solutions_subtitle: "Na Heken, não impulsionamos posts. Construímos sistemas de aquisição e escala. Diferentes mercados, uma filosofia.",
        service_1_title: "Meta Ads",
        service_1_subtitle: "Gestão de Meta Ads",
        service_1_desc: "Estratégias orientadas por dados e ROI. Facebook e Instagram Ads com foco em conversão.",
        service_2_title: "Google Ads",
        service_2_subtitle: "Gestão de Google Ads",
        service_2_desc: "Aquisição previsível e escalável. Search, Display e YouTube Ads otimizados.",
        service_3_title: "Estruturação de Funis",
        service_3_subtitle: "Funnel Structuring",
        service_3_desc: "Do clique à conversão. Funis otimizados para maximizar cada etapa do processo de vendas.",
        service_4_title: "Performance Analytics",
        service_4_subtitle: "Análise de Performance",
        service_4_desc: "Decisões baseadas em métricas reais. Dashboards e relatórios que guiam a estratégia.",
        method_title: "Nosso Método de Escala",
        method_subtitle: "Vamos estruturar sua máquina de aquisição.",
        step_1_title: "Diagnóstico",
        step_1_desc: "Análise profunda do seu cenário atual, métricas e oportunidades de crescimento.",
        step_2_title: "Estratégia",
        step_2_desc: "Planejamento de mídia orientado por ROI. Definição de canais, públicos e mensagens.",
        step_3_title: "Execução",
        step_3_desc: "Implementação orientada por dados. Campanhas, criativos e landing pages otimizadas.",
        step_4_title: "Otimização",
        step_4_desc: "Melhoria contínua baseada em métricas reais. Testes A/B e ajustes constantes.",
        method_cta: "Iniciar diagnóstico gratuito",
        final_title: "Pronto para escalar?",
        final_subtitle: "Vamos estruturar sua máquina de aquisição.",
        final_cta: "Falar com especialista agora",
        floating_cta: "WhatsApp",
        footer_rights: "Todos os direitos reservados."
    },
    en: {
        header_cta: "Contact us",
        hero_headline_1: "Scale Demand.",
        hero_headline_2: "Build Predictable Sales.",
        hero_subheadline: "We turn marketing investment into predictable sales across Brazil and the UK.",
        hero_cta_primary: "Talk to a specialist on WhatsApp",
        hero_cta_secondary: "See how it works",
        problems_title: "You're investing in ads… but not scaling?",
        problem_1_title: "High cost per lead",
        problem_1_desc: "You're spending more than you should to acquire each potential customer.",
        problem_2_title: "Unqualified leads",
        problem_2_desc: "Your leads don't have the profile or real interest in your product.",
        problem_3_title: "Lack of strategy",
        problem_3_desc: "Campaigns without clear direction and continuous optimization.",
        problem_4_title: "Inconsistent results",
        problem_4_desc: "One good month, another bad. No revenue predictability.",
        problems_cta: "Solve these problems now",
        solutions_title: "Performance isn't luck. It's strategy.",
        solutions_subtitle: "At Heken, we don't boost posts. We build acquisition and scale systems. Different markets, one philosophy.",
        service_1_title: "Meta Ads",
        service_1_subtitle: "Meta Ads Management",
        service_1_desc: "Data-driven and ROI-focused strategies. Facebook and Instagram Ads with conversion focus.",
        service_2_title: "Google Ads",
        service_2_subtitle: "Google Ads Management",
        service_2_desc: "Predictable and scalable acquisition. Optimized Search, Display and YouTube Ads.",
        service_3_title: "Funnel Structuring",
        service_3_subtitle: "Funnel Structuring",
        service_3_desc: "From click to conversion. Optimized funnels to maximize each stage of the sales process.",
        service_4_title: "Performance Analytics",
        service_4_subtitle: "Performance Analytics",
        service_4_desc: "Decisions based on real metrics. Dashboards and reports that guide strategy.",
        method_title: "Our Scaling Method",
        method_subtitle: "Let's structure your acquisition machine.",
        step_1_title: "Diagnosis",
        step_1_desc: "Deep analysis of your current scenario, metrics and growth opportunities.",
        step_2_title: "Strategy",
        step_2_desc: "ROI-driven media planning. Definition of channels, audiences and messages.",
        step_3_title: "Execution",
        step_3_desc: "Data-driven implementation. Campaigns, creatives and optimized landing pages.",
        step_4_title: "Optimization",
        step_4_desc: "Continuous improvement based on real metrics. A/B testing and constant adjustments.",
        method_cta: "Start free diagnosis",
        final_title: "Ready to scale?",
        final_subtitle: "Let's structure your acquisition machine.",
        final_cta: "Talk to a specialist now",
        floating_cta: "WhatsApp",
        footer_rights: "All rights reserved."
    }
};

// Current language state
let currentLang = 'pt';

// ============================================
// LANGUAGE TOGGLE FUNCTIONALITY
// ============================================
function initLanguageToggle() {
    const langButtons = document.querySelectorAll('.lang-btn');
    
    langButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            if (lang !== currentLang) {
                currentLang = lang;
                updateLanguage(lang);
                updateActiveButton(this);
            }
        });
    });
}

function updateLanguage(lang) {
    const elements = document.querySelectorAll('[data-i18n]');
    
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
    
    // Update HTML lang attribute
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
}

function updateActiveButton(activeBtn) {
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(btn => btn.classList.remove('active'));
    activeBtn.classList.add('active');
}

// ============================================
// PARTICLE ANIMATION SYSTEM
// ============================================
class ParticleSystem {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 50;
        this.connectionDistance = 150;
        this.mouseX = 0;
        this.mouseY = 0;
        this.isRunning = true;
        
        this.init();
        this.bindEvents();
        this.animate();
    }
    
    init() {
        this.resize();
        this.createParticles();
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.2
            });
        }
    }
    
    bindEvents() {
        window.addEventListener('resize', () => {
            this.resize();
            this.createParticles();
        });
        
        window.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });
        
        // Pause animation when tab is not visible
        document.addEventListener('visibilitychange', () => {
            this.isRunning = !document.hidden;
            if (this.isRunning) this.animate();
        });
    }
    
    updateParticles() {
        this.particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Wrap around edges
            if (particle.x < 0) particle.x = this.canvas.width;
            if (particle.x > this.canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = this.canvas.height;
            if (particle.y > this.canvas.height) particle.y = 0;
        });
    }
    
    drawParticles() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw connections
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < this.connectionDistance) {
                    const opacity = (1 - distance / this.connectionDistance) * 0.3;
                    this.ctx.beginPath();
                    this.ctx.strokeStyle = `rgba(57, 255, 20, ${opacity})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
                    this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    this.ctx.stroke();
                }
            }
        }
        
        // Draw particles
        this.particles.forEach(particle => {
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(57, 255, 20, ${particle.opacity})`;
            this.ctx.fill();
        });
    }
    
    animate() {
        if (!this.isRunning) return;
        
        this.updateParticles();
        this.drawParticles();
        requestAnimationFrame(() => this.animate());
    }
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    fadeElements.forEach((el, index) => {
        el.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(el);
    });
}

// ============================================
// HEADER SCROLL EFFECT
// ============================================
function initHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
function initSmoothScroll() {
    const anchors = document.querySelectorAll('a[href^="#"]');
    
    anchors.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// BUTTON RIPPLE EFFECT
// ============================================
function initButtonRipple() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                pointer-events: none;
                width: 100px;
                height: 100px;
                left: ${x - 50}px;
                top: ${y - 50}px;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    // Add ripple animation style
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ============================================
// FLOATING WHATSAPP VISIBILITY
// ============================================
function initFloatingWhatsApp() {
    const floatingBtn = document.querySelector('.floating-whatsapp');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            floatingBtn.style.opacity = '1';
            floatingBtn.style.pointerEvents = 'auto';
        } else {
            floatingBtn.style.opacity = '0';
            floatingBtn.style.pointerEvents = 'none';
        }
    });
    
    // Initially hidden
    floatingBtn.style.opacity = '0';
    floatingBtn.style.pointerEvents = 'none';
    floatingBtn.style.transition = 'opacity 0.3s ease';
}

// ============================================
// INITIALIZE ALL FEATURES
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Initialize particle system
    new ParticleSystem('particles-canvas');
    
    // Initialize language toggle
    initLanguageToggle();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Initialize header scroll effect
    initHeaderScroll();
    
    // Initialize smooth scroll
    initSmoothScroll();
    
    // Initialize button ripple
    initButtonRipple();
    
    // Initialize floating WhatsApp
    initFloatingWhatsApp();
    
    console.log('Heken Performance - Landing Page Initialized');
});
