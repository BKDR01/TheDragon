    const SEGMENTS = 50; 
    const dragonParts = [];

    for (let i = 1; i < SEGMENTS; i++) {
      const part = document.createElement("div");
      part.classList.add("dragon");
      if (i === 0) part.classList.add("head");
      document.body.appendChild(part);
      dragonParts.push({ el: part, x: window.innerWidth / 2, y: window.innerHeight / 2 });
    }

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animate() {
      let prevX = mouseX;
      let prevY = mouseY;

      dragonParts.forEach((part, index) => {
        part.x += (prevX - part.x) * 0.5;
        part.y += (prevY - part.y) * 0.5;

        part.el.style.transform = `translate(${part.x}px, ${part.y}px)`;

        prevX = part.x;
        prevY = part.y;
      });

      requestAnimationFrame(animate);
    }

    animate();