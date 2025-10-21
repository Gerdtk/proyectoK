document.addEventListener("DOMContentLoaded", () => {
  const btnVolador = document.getElementById("volador");
  const billDiv = document.getElementById("bill");

  btnVolador.addEventListener("click", () => {
    const rect = btnVolador.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const windowCenter = window.innerWidth / 2;

    // quitamos clases previas
    billDiv.classList.remove("left", "right");

    if (centerX > windowCenter) {
      billDiv.classList.add("right"); // botón a la derecha → panel hacia la izquierda
    } else {
      billDiv.classList.add("left"); // botón a la izquierda → panel hacia la derecha
    }

    // alternamos visibilidad
    billDiv.classList.toggle("active");
  });
});

/* arrastre de botton */ 
document.addEventListener("DOMContentLoaded", () => {
  const btnVolador = document.getElementById("volador");
  let isDragging = false;
  let offsetX = 0;
  let velocityX = 0;
  let lastX = 0;
  let animationFrame;

  // === Inicio del arrastre ===
  btnVolador.addEventListener("mousedown", (e) => startDrag(e));
  btnVolador.addEventListener("touchstart", (e) => startDrag(e.touches[0]));

  function startDrag(e) {
    isDragging = true;
    const rect = btnVolador.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    lastX = e.clientX;
    cancelAnimationFrame(animationFrame);
    btnVolador.style.transition = "none";
  }

  // === Movimiento horizontal ===
  document.addEventListener("mousemove", (e) => moveDrag(e));
  document.addEventListener("touchmove", (e) => moveDrag(e.touches[0]));

  function moveDrag(e) {
    if (!isDragging) return;

    const x = e.clientX - offsetX;
    const maxX = window.innerWidth - btnVolador.offsetWidth;
    const boundedX = Math.max(0, Math.min(x, maxX));

    velocityX = e.clientX - lastX;
    lastX = e.clientX;

    btnVolador.style.left = `${boundedX}px`;
    btnVolador.style.top = `20px`; // 🔒 Fijo en la parte superior
  }

  // === Fin del arrastre ===
  document.addEventListener("mouseup", endDrag);
  document.addEventListener("touchend", endDrag);

  function endDrag() {
    if (!isDragging) return;
    isDragging = false;
    inertiaMove();
  }

  // === Inercia lateral ===
  function inertiaMove() {
    const friction = 0.95;
    const stopSpeed = 0.5;

    function frame() {
      const rect = btnVolador.getBoundingClientRect();
      let nextX = rect.left + velocityX;
      const maxX = window.innerWidth - rect.width;

      if (nextX < 0 || nextX > maxX) velocityX *= -0.6;
      nextX = Math.max(0, Math.min(nextX, maxX));

      btnVolador.style.left = `${nextX}px`;
      btnVolador.style.top = `20px`; // siempre fijo arriba

      velocityX *= friction;

      if (Math.abs(velocityX) > stopSpeed) {
        animationFrame = requestAnimationFrame(frame);
      } else {
        btnVolador.style.transition = "box-shadow 0.2s ease";
      }
    }

    animationFrame = requestAnimationFrame(frame);
  }
});

