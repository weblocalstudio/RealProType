gsap.registerPlugin(ScrollTrigger);

// 1. ANIMACIÓN DE ENTRADA
gsap.from(".logo-animado", {
    duration: 1.2,
    opacity: 0,
    y: -50,
    ease: "power3.out"
});

gsap.from(".titulo-principal", {
    duration: 1.5,
    opacity: 0,
    y: 30,
    delay: 0.4,
    ease: "power3.out"
});

gsap.from(".subtitulo", {
    duration: 1.5,
    opacity: 0,
    y: 20,
    delay: 0.7,
    ease: "power3.out"
});


// 2. ANIMACIONES CON SCROLL

// Primera tarjeta: Soporte Dev
gsap.to("#info1", {
    scrollTrigger: {
        trigger: "#seccion-soporte",
        start: "top 60%",
        end: "top 20%",
        scrub: true,
    },
    opacity: 1,
    y: 0,
    duration: 1
});

// Segunda tarjeta: Comunidad
gsap.to("#info2", {
    scrollTrigger: {
        trigger: "#seccion-comunidad",
        start: "top 60%",
        end: "top 20%",
        scrub: true,
    },
    opacity: 1,
    y: 0,
    duration: 1
});

// Tercera tarjeta: Seguridad
gsap.to("#info3", {
    scrollTrigger: {
        trigger: "#seccion-seguridad",
        start: "top 60%",
        end: "top 20%",
        scrub: true,
    },
    opacity: 1,
    y: 0,
    duration: 1
});

// Botón final
gsap.from(".boton-whatsapp", {
    scrollTrigger: {
        trigger: "#unirse",
        start: "top 75%",
        toggleActions: "play none none reverse"
    },
    scale: 0.7,
    opacity: 0,
    duration: 0.5,
    ease: "back.out(1.5)"
});