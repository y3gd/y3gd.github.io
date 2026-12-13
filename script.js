const triggers = document.querySelectorAll('.nav-trigger');
const modals = document.querySelectorAll('.modal-overlay');
const closeBtns = document.querySelectorAll('.close-btn');
const logo = document.querySelector('.logo');

function openModal(modal) {
    const box = modal.querySelector('.modal-box');
    modal.style.display = 'flex';
    gsap.fromTo(modal, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power2.out" });
    gsap.fromTo(box, { scale: 0.92, y: 15, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.35, ease: "back.out(1.4)" });
}

function closeModal(modal) {
    const box = modal.querySelector('.modal-box');
    gsap.to(box, { scale: 0.94, y: 10, opacity: 0, duration: 0.2, ease: "power2.in" });
    gsap.to(modal, {
        opacity: 0,
        duration: 0.25,
        onComplete: () => {
            modal.style.display = 'none';
        }
    });
}

triggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = btn.getAttribute('data-target');
        const targetModal = document.getElementById(targetId);
        if (targetModal) openModal(targetModal);
    });
});

closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        closeModal(btn.closest('.modal-overlay'));
    });
});

modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal(modal);
        }
    });
});

document.addEventListener('contextmenu', function(e) {
    if (e.target.tagName === 'IMG') {
        e.preventDefault();
    }
});

if (logo) {
    logo.addEventListener('mouseenter', () => {
        gsap.to(logo, {
            opacity: 0.2,
            duration: 0.08,
            repeat: 5,
            yoyo: true,
            onComplete: () => gsap.set(logo, { opacity: 1 })
        });
    });
}

const tl = gsap.timeline();
tl.from("header", { y: -30, opacity: 0, duration: 0.8, ease: "power3.out" })
  .from("footer", { y: 20, opacity: 0, duration: 0.6, ease: "power3.out" }, "-=0.5")
  .from(".sigil-bg", {
      scale: 0.9,
      opacity: 0,
      duration: 1.2,
      ease: "power2.out",
      onComplete: () => {
          gsap.to(".sigil-bg", {
              y: -12,
              duration: 2.2,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut"
          });
      }
  }, "-=0.6");
