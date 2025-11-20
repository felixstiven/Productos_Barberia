
    // JavaScript simple para simular envío de formulario
    
      const form = document.getElementById('contactForm');
      const resp = document.getElementById('formResponse');

      form.addEventListener('submit', function(e){
        e.preventDefault();
        // Validación rápida
        const nombre = document.getElementById('nombre').value.trim();
        const telefono = document.getElementById('telefono').value.trim();
        const servicio = document.getElementById('servicio').value;
        const fecha = document.getElementById('fecha').value;

        if(!nombre || !telefono || !servicio || !fecha){
          resp.textContent = 'Por favor completa todos los campos requeridos.';
          resp.style.color = '#c0392b';
          return;
        }

        // Simulación de envío
        resp.textContent = 'Gracias, tu solicitud ha sido enviada. Te contactaremos pronto para confirmar la cita.';
        resp.style.color = '#2e7d32';
        alert("se envio el formulario")

        const datos = {
          nombre: nombre,
          telefono: telefono,
          servicio: servicio,
          fecha: fecha,
        }
        const pasear = JSON.stringify(datos)
        localStorage.setItem("Cliente",  pasear)
        console.log("estoy hay en los datos ", datos )
        form.reset();
      });
    
      
      


  // Animación suave al hacer clic en enlaces del menú
  