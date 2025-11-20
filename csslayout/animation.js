// class HoverEffect {
//   constructor(el) {
//     this.el = el; // Guarda el elemento HTML
//     this.hover = false; // Estado de hover
//     this.calculatePosition(); // Calcula centro y tamaño
//     this.attachEventsListener(); // Agrega eventos
//   }

//   attachEventsListener() {
//     // Usa funciones flecha para mantener el contexto de this
//     window.addEventListener('mousemove', e => this.onMouseMove(e));
//     window.addEventListener('resize', () => this.calculatePosition());
//   }

//   calculatePosition() {
//     // Reinicia transformaciones
//     gsap.set(this.el, { x: 0, y: 0, scale: 1 });

//     // Obtiene posición y tamaño del elemento
//     const box = this.el.getBoundingClientRect();
//     this.x = box.left + box.width / 2;
//     this.y = box.top + box.height / 2;
//     this.width = box.width;
//     this.height = box.height;
//   }

//   onMouseMove(e) {
//     // Calcula distancia entre cursor y centro del elemento
//     const dx = e.clientX - this.x;
//     const dy = e.clientY - this.y;
//     const distance = Math.sqrt(dx * dx + dy * dy);

//     const hoverArea = this.hover ? 0.7 : 0.5;

//     if (distance < this.width * hoverArea) {
//       if (!this.hover) this.hover = true;
//       this.onHover(e.clientX, e.clientY);
//     } else if (this.hover) {
//       this.onLeave();
//       this.hover = false;
//     }
//   }

//   onHover(x, y) {
//     // Anima el elemento hacia el cursor
//     gsap.to(this.el, {
//       x: (x - this.x) * 0.3,
//       y: (y - this.y) * 0.3,
//       scale: 1.05,
//       ease: 'power2.out',
//       duration: 0.4
//     });
//     this.el.style.zIndex = 10;
//   }

//   onLeave() {
//     // Devuelve el elemento a su posición original
//     gsap.to(this.el, {
//       x: 0,
//       y: 0,
//       scale: 1,
//       ease: 'elastic.out(1.2, 0.4)',
//       duration: 0.7
//     });
//     this.el.style.zIndex = 1;
//   }
// }


// document.querySelectorAll('.card, .boton, .imagen').forEach(el => {
//     new HoverEffect(el);
// });


