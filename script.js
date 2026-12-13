        const triggers = document.querySelectorAll('.nav-trigger');
        const modals = document.querySelectorAll('.modal-overlay');
        const closeBtns = document.querySelectorAll('.close-btn');

        triggers.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = btn.getAttribute('data-target');
                document.getElementById(targetId).style.display = 'flex';
            });
        });

        closeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                btn.closest('.modal-overlay').style.display = 'none';
            });
        });

        modals.forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.style.display = 'none';
                }
            });
        });
        // Chặn menu chuột phải trên toàn bộ thẻ <img>
document.addEventListener('contextmenu', function(e) {
    if (e.target.tagName === 'IMG') {
        e.preventDefault();
    }
});

gsap.from("header", { y: -30, opacity: 0, duration: 0.8, ease: "power3.out" });

gsap.from(".sigil-bg", { 
    scale: 0.9, 
    opacity: 0, 
    duration: 1.2, 
    delay: 0.2, 
    ease: "power2.out",
    onComplete: () => {
        gsap.to(".sigil-bg", {
            y: -12,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
    }
});
