document.addEventListener("DOMContentLoaded", () => {

  // --- Google Drive Image Auto-Fallback Engine ---
  const driveImages = document.querySelectorAll('.drive-img');
  driveImages.forEach(img => {
    const driveId = img.getAttribute('data-drive-id');
    if (!driveId) return;

    // Fallback URLs array
    const fallbacks = [
      `https://lh3.googleusercontent.com/d/${driveId}`,
      `https://drive.google.com/uc?export=view&id=${driveId}`,
      `https://drive.google.com/thumbnail?id=${driveId}&sz=w1000`
    ];

    let currentFallbackIndex = 0;

    img.addEventListener('error', function handleImageError() {
      currentFallbackIndex++;
      if (currentFallbackIndex < fallbacks.length) {
        this.src = fallbacks[currentFallbackIndex];
      } else {
        // If all drive links fail, fallback to a elegant placeholder
        this.src = "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=1000";
        this.removeEventListener('error', handleImageError);
      }
    });
  });

  // --- Canvas Soft Floating Particles ---
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particles = [];
    const count = window.innerWidth < 768 ? 40 : 80;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 3 + 1,
        alpha: Math.random() * 0.5 + 0.2,
        speedY: Math.random() * 0.5 + 0.2,
        speedX: Math.sin(Math.random() * Math.PI) * 0.3
      });
    }
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.y -= p.speedY;
      p.x += p.speedX;
      if (p.y < -10) {
        p.y = canvas.height + 10;
        p.x = Math.random() * canvas.width;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(232, 107, 139, ${p.alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(drawParticles);
  }

  window.addEventListener('resize', () => {
    resizeCanvas();
    if (typeof ScrollTrigger !== "undefined") {
      ScrollTrigger.refresh();
    }
  });
  
  resizeCanvas();
  drawParticles();

  // --- GSAP ScrollTrigger Stack Tunnel Animation ---
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);

    const cards = gsap.utils.toArray(".journey-card");
    const totalCards = cards.length;

    // Dynamically set stack wrapper height
    const wrapper = document.querySelector('.stack-wrapper');
    if (wrapper) {
      wrapper.style.height = `${(totalCards + 1) * 100}vh`;
    }

    // Initialize Card Stack State (Micro-scale inside center)
    cards.forEach((card, index) => {
      if (index === 0) {
        gsap.set(card, { scale: 1, opacity: 1, zIndex: 10 });
      } else {
        gsap.set(card, { scale: 0.1, opacity: 0, zIndex: 10 + index });
      }
    });

    // Main Nested Zoom Timeline
    const mainTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".stack-wrapper",
        start: "top top",
        end: "bottom bottom",
        scrub: 0.6,
        onUpdate: (self) => {
          const pct = Math.round(self.progress * 100);
          const percentEl = document.getElementById("journeyPercent");
          const fillEl = document.getElementById("journeyFill");
          
          if (fillEl) fillEl.style.width = `${pct}%`;
          if (percentEl) {
            if (pct < 5) percentEl.textContent = "START 🍼";
            else if (pct >= 95) percentEl.textContent = "HBD PREET! 🎂";
            else percentEl.textContent = `${pct}% BDAY ROAD`;
          }
        }
      }
    });

    // Nested Inside-Out Zoom Transitions
    for (let i = 0; i < totalCards - 1; i++) {
      const currentCard = cards[i];
      const nextCard = cards[i + 1];

      mainTimeline
        .to(nextCard, {
          scale: 1,
          opacity: 1,
          duration: 1,
          ease: "power2.inOut"
        })
        .to(currentCard, {
          scale: 2.5,
          opacity: 0,
          filter: "blur(12px)",
          duration: 1,
          ease: "power2.inOut"
        }, "<");
    }
  }

  // --- Fireworks Event Trigger ---
  const celebrateBtn = document.getElementById("celebrateBtn");
  if (celebrateBtn && typeof confetti !== "undefined") {
    celebrateBtn.addEventListener("click", () => {
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;

      (function frame() {
        confetti({
          particleCount: 8,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#E86B8B', '#D44D72', '#D4A359', '#FFFFFF']
        });
        confetti({
          particleCount: 8,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#E86B8B', '#D44D72', '#D4A359', '#FFFFFF']
        });

        if (Date.now() < animationEnd) {
          requestAnimationFrame(frame);
        }
      })();
    });
  }

});
