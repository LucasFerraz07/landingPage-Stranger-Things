gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

// Scrool suave
ScrollSmoother.create({
  smooth: 2,
  effects: true,
});

function animarPagina() {
  // Animações de entrada
  gsap.from(".hero", {
    opacity: 0,
    duration: 1.3,
  });

  gsap.from("picture:nth-child(1)", {
    duration: 1.3,
    y: -60,
  });
  gsap.from("picture:nth-child(2)", {
    duration: 1.3,
    y: 60,
  });

  // Animação Títulos

  //Selecionar elementos com a classe "textoSplit" e aplicar animação
  const grupoSplit = document.querySelectorAll(".textoSplit");

  //Animar de  forma independente para cada elemento
  grupoSplit.forEach((element) => {
    const split = SplitText.create(element, {
      type: "lines, words, chars",
      mask: "lines",
    });

    gsap.from(split.chars, {
      y: 30,
      opacity: 0,
      stagger: 0.05,
      duration: 0.4,
      scrollTrigger: {
        trigger: element,
      },
    });
  });

  //Animação Cards
  gsap.from(".card", {
    opacity: 0,
    y: 30,
    stagger: 0.5,
    filter: "blur(10px)", // Efeito de desfoque
    scrollTrigger: {
      trigger: ".cards",
      markers: false,
      start: "0% 80%",
      end: "100% 50%",
      scrub: true, // Sincroniza a animação com o scroll
    },
  });

  // Animação cidades
  gsap.from(".secaoObrigado ul li", {
    opacity: 0,
    x: 40,
    stagger: 0.3,
    filter: "blur(10px)",
    scrollTrigger: {
      trigger: ".secaoObrigado",
      markers: false,
      start: "10% 80%",
      end: "70% 50%",
      scrub: true,
    },
  });
}

// Preloader -> Cria TL
const tl = gsap.timeline({
  onComplete() {
    animarPagina();
    gsap.to("#preloader", {
      opacity: 0,
      display: "none",
    });
  },
});

tl.from("#preloader path", {
  y: 30,
  duration: 1,
});

tl.to("#preloader path", {
  fill: "rgba(168, 19, 19)",
  duration: 2,
});
