export default function NavBar() {

    return (
        <div className="bg-gray-800/80 fixed top-0 z-50 backdrop-blur-sm w-full h-22 flex justify-around items-center">
            <div className="flex items-center gap-5">
                <div className="bg-orange-400 w-12 h-12 flex items-center justify-center m-auto rounded-full" aria-label="Icono de barbería">
                    <span className="w-full h-full text-4xl">✂️</span>
                </div>
                <h1 className="text-4xl font-bold text-white">Barber GemFelix</h1>
            </div>
            <nav className="flex " aria-label="Navegación principal">
                <ul className="flex gap-5  font-bold ">
                    <li><a className="text-white font-bold  hover:bg-orange-300 p-4 rounded-2xl bg-orange-400" href="#inicio">Inicio</a></li>
                    <li><a className="text-white font-bold  hover:bg-orange-300 p-4 rounded-2xl bg-orange-400" href="#servicios">Servicios</a></li>
                    <li><a className="text-white font-bold  hover:bg-orange-300 p-4 rounded-2xl bg-orange-400" href="#galeria">Galería</a></li>
                    <li><a className="text-white font-bold  hover:bg-orange-300 p-4 rounded-2xl bg-orange-400" href="#contacto">Contacto</a></li>
                </ul>
            </nav>
        </div>
    )
}