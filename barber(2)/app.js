// JavaScript simple para simular envío de formulario



    
const form = document.getElementById('contactForm');
const resp = document.getElementById('formResponse');

form.addEventListener('submit', function(e){
    e.preventDefault();
    // Validación rápida
    const nombre = document.getElementById('nombre').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const servicio = document.getElementById('servicio').value;
    const fecha = document.getElementById('fecha').value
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



const next = document.getElementById("next");
const prev = document.getElementById("prev");

// Javascript para realizar slider de imagens 

// array de imagenes 
const galery = [
    {
        src: "../public/corte1.jpeg",
        alt: "stylo1",
        titulo: "Corte 1",
        description: "Aca va la descripcion del corte",
        info: "Aca va la informacion del corte"
        
    },
    {
        src: "../public/corte2.jpeg",
        alt: "stylo2",
        titulo: "Corte 2",
        description: "Aca va la descripcion del corte",
        info: "Aca va la informacion del corte"
    },
    {
        src: "../public/corte3.jpeg",
        alt: "stylo3",
        titulo: "Corte 3",
        description: "Aca va la descripcion del corte",
        info: "Aca va la informacion del corte"
    },
    {
        src: "../public/corte4.jpeg",
        alt: "stylo4",
        titulo: "Corte 4",
        description: "Aca va la descripcion del corte",
        info: "Aca va la informacion del corte"
    },
    {
        src: "../public/corte5.jpeg",
        alt: "stylo5",
        titulo: "Corte 5",
        description: "Aca va la descripcion del corte",
        info: "Aca va la informacion del corte"
    },
    {
        src: "../public/corte6.jpeg",
        alt: "stylo6",
        titulo: "Corte 6",
        description: "Aca va la descripcion del corte",
        info: "Aca va la informacion del corte"
    },
    {
        src: "../public/corte7.jpeg",
        alt: "stylo7",
        titulo: "Corte 7",
        description: "Aca va la descripcion del corte",
        info: "Aca va la informacion del corte"
    },
    {
        src: "../public/corte8.jpeg",
        alt: "stylo8",
        titulo: "Corte 8",
        description: "Aca va la descripcion del corte",
        info: "Aca va la informacion del corte"
    },
    {
        src: "../public/corte9.jpeg",
        alt: "stylo9",
        titulo: "Corte 9",
        description: "Aca va la descripcion del corte",
        info: "Aca va la informacion del corte"
    },
    {
        src: "../public/corte10.jpeg",
        alt: "stylo10",
        titulo: "Corte 10",
        description: "Aca va la descripcion del corte",
        info: "Aca va la informacion del corte"
    },
    {
        src: "../public/corte11.jpeg",
        alt: "stylo11",
        titulo: "Corte 11",
        description: "Aca va la descripcion del corte",
        info: "Aca va la informacion del corte"
    },

    
];
console.log("longitud", galery.length)

// control del indice
let indiceActual = 0;

// Referencia a elementos del Dom
const imagenACtual = document.getElementById("imagenActual");
const titleImage = document.getElementById("titleImage");
const descriptionImage = document.getElementById("descriptionImage");
// referencia para insertar imagenes
const thumbnails = document.getElementById("thumbnails")
//Referencia a buttons
const btnAnterior = document.getElementById("btnAnterior");
const btnSiguiente = document.getElementById("btnSiguiente");
const btnAleatorio = document.getElementById("btnAleatorio");
const btnInfo = document.getElementById("btnInfo");
const imageActualNum = document.getElementById("imageActualNum");
const totalImages = document.getElementById("totalImages");
const thumbnail = document.querySelectorAll("thumbnail");
const modal = document.getElementById("modal");
const closedModal = document.getElementById("closedModal");
const modalText = document.getElementById("modalText");


let imagenActualIndixe = 0;

// Funcion para actualizar la imagen principal 
function actualizarImagen(index){
    //validar que el indice este en el rango valido
    if(index < 0 || index >= galery.length) return;

    const images = galery[index];

    setTimeout(()=>{
        //actualizar contenido
        imagenACtual.src = images.src;
        titleImage.textContent = images.titulo;
        descriptionImage.textContent = images.description;
        imageActualNum.textContent = index + 1;

        // efecto de fade in
        imagenACtual.style.opacity = '1';
    },150);

    // actualizar indice actual
    imagenActualIndixe = index;

    // actualizar thumbnails
    actualizarThumbnails(index);
    // actualizar botones
    actualizarBotones();

}

//actualizarImagen(2)

// Pintar todas las imaganes en Thumbnails
function listImagThumbnails () {
        galery.map((image) => {
        const img = document.createElement("img");
        img.classList.add("thumbnail");
        img.src = image.src;

        thumbnails.appendChild(img);
        console.log(img)
    });
}

listImagThumbnails()

// Funcion para atualizar thumbnails activos
function actualizarThumbnails(activeIndex){
    thumbnail.forEach((thumbnail, index) => {
        if(index === activeIndex){
            thumbnail.classList.add("activo");
        }else{
            thumbnail.classList.remove("activo");
        }
    });
}

// Funcion para actualizar botones 
function actualizarBotones(){
    btnAnterior.disabled = imagenActualIndixe === 0;
    btnSiguiente.disabled = imagenActualIndixe === galery.length -1;
}

// funcion para ir a la imagen anterior
function imagenAnterior(){
    if(imagenActualIndixe > 0 && imagenActualIndixe <= galery.length) actualizarImagen(imagenActualIndixe - 1);
}

// Funcion para ir a la siguiente imagen
function imagenSiguiente(){
    if(imagenActualIndixe < galery.length) actualizarImagen(imagenActualIndixe + 1);
}

// funtion para mostrar imagen aleatoria
function imagenAleatoria(){
    let nuevoIndex;
    do{
        nuevoIndex = Math.floor(Math.random() * galery.length);
        
    }while (nuevoIndex === imagenActualIndixe && galery.length > 1);
    actualizarImagen(nuevoIndex);
}

// funcion para mostrar informacion
function mostrarInformacion(){
    const image = galery[imagenActualIndixe];
    modalText.textContent = image.info;
    modal.style.display="block";
}

// funcion cerrar modal
function closedModals(){
    modal.style.display="none";
}

// Event Listener para botones
btnAnterior.addEventListener("click", imagenAnterior);
btnSiguiente.addEventListener("click", imagenSiguiente);
btnAleatorio.addEventListener("click", imagenAleatoria);
btnInfo.addEventListener("click", mostrarInformacion);

// Event Listener para modal
closedModal.addEventListener("click", closedModals);


// funcion para actualizar el thumbnails y actualizar imagen principal






