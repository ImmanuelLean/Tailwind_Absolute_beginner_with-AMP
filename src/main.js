import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const motion = gsap.matchMedia();

motion.add("(prefers-reduced-motion: no-preference)", () => {
  const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

  intro
    .from('[data-animate="logo"]', { autoAlpha: 0, y: -24, duration: 0.6 })
    .from(
      '[data-animate="hero-title"]',
      { autoAlpha: 0, y: 32, duration: 0.8 },
      "-=0.3",
    );

  gsap.utils.toArray('[data-animate="reveal"]').forEach((element) => {
    gsap.from(element, {
      autoAlpha: 0,
      y: 40,
      duration: 0.7,
      ease: "power2.out",
      scrollTrigger: {
        trigger: element,
        start: "top 85%",
        once: true,
      },
    });
  });

  const card = document.querySelector('[data-animate="gsap-card"]');

  if (card) {
    const content = card.querySelector("[data-card-content]");
    const items = card.querySelectorAll("[data-card-item]");

    gsap
      .timeline({
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          once: true,
        },
      })
      .from(card, {
        autoAlpha: 0,
        y: 70,
        rotation: -5,
        scale: 0.85,
        duration: 0.8,
        ease: "back.out(1.7)",
      })
      .from(
        items,
        {
          autoAlpha: 0,
          x: -24,
          duration: 0.4,
          stagger: 0.12,
        },
        "-=0.35",
      );

    const liftCard = () => {
      gsap.to(card, { y: -10, rotation: 1, duration: 0.3, ease: "power2.out" });
      gsap.to(content, { scale: 1.03, duration: 0.3, ease: "power2.out" });
    };

    const resetCard = () => {
      gsap.to(card, { y: 0, rotation: 0, duration: 0.4, ease: "power2.out" });
      gsap.to(content, { scale: 1, duration: 0.4, ease: "power2.out" });
    };

    card.addEventListener("pointerenter", liftCard);
    card.addEventListener("pointerleave", resetCard);
    card.addEventListener("focus", liftCard);
    card.addEventListener("blur", resetCard);

    return () => {
      card.removeEventListener("pointerenter", liftCard);
      card.removeEventListener("pointerleave", resetCard);
      card.removeEventListener("focus", liftCard);
      card.removeEventListener("blur", resetCard);
    };
  }
});

if (import.meta.hot) {
  import.meta.hot.dispose(() => motion.revert());
}

export { gsap, ScrollTrigger };
