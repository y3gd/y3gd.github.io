const openBtn = document.getElementById('open-btn');
const introOverlay = document.querySelector('.intro-overlay');
const cloudLeft = document.querySelector('.cloud-left');
const cloudRight = document.querySelector('.cloud-right');
const revealLayer = document.querySelector('.reveal-layer');

// 1. Hiệu ứng mây trôi bồng bềnh nhẹ nhàng lúc chờ mở
const idleLeft = gsap.to(cloudLeft, {
    x: 15,
    y: -8,
    duration: 3.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});

const idleRight = gsap.to(cloudRight, {
    x: -15,
    y: 8,
    duration: 3.8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});

// Ẩn nhẹ lớp ngày tháng phía sau trước khi rẽ mây
gsap.set(revealLayer, { scale: 0.92, opacity: 0 });

// 2. Sự kiện khi bấm nút
openBtn.addEventListener('click', () => {
    // Dừng hiệu ứng trôi tự do
    idleLeft.kill();
    idleRight.kill();

    const tl = gsap.timeline();

    // Bước 1: Dòng chữ "today is a special day" và nút bấm mờ dần đi
    tl.to(introOverlay, {
        opacity: 0,
        y: -15,
        duration: 0.7,
        ease: "power2.inOut",
        onComplete: () => {
            introOverlay.style.display = 'none';
        }
    })
    // Bước 2: Hai đám mây rẽ sang hai bên màn hình
    .to(cloudLeft, {
        xPercent: -115,
        opacity: 0.4,
        duration: 2.2,
        ease: "power3.inOut"
    }, "-=0.2")
    .to(cloudRight, {
        xPercent: 115,
        opacity: 0.4,
        duration: 2.2,
        ease: "power3.inOut"
    }, "<")
    // Bước 3: Ngày 25/5/2027 hiện rõ và phóng nhẹ ra giữa màn hình
    .to(revealLayer, {
        scale: 1,
        opacity: 1,
        duration: 1.4,
        ease: "power2.out"
    }, "-=1.5");
});
