export default function Header() {
    return (
        <header className="w-full ">
            <div className="w-full mt-25 grid grid-cols-2 gap-5 text-center justify-center" id="inicio">
                <div className="w-full text-center m-auto">
                    <h2 className="text-4xl font-bold text-white mb-20">Cortes modernos, tradición y estilo.</h2>
                    <p className="text-white mb-8 text-2xl">En Barber GemFelix cuidamos cada detalle: precisión, confianza y un ambiente único para que te sientas como en casa.</p>
                    <a href="#contacto" className="text-white bg-orange-400 p-4 rounded-2xl mt-20">Reserva tu cita</a>
                    <span className="tag" style={{ marginLeft: 10 }}>Atendemos de 9:00 a 19:00</span>
                </div>
                <div className="hero__image" aria-label="Imagen de barbería">
                    <img className="w-full h-[500px] object-contain" src="./Logobarbería.png" alt="" />
                </div>
            </div>
        </header>
    )
}