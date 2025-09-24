import {Link, useLocation} from 'react-router-dom'

function Menu() {

  const location = useLocation();

  let bgClass = "";
  if (location.pathname === "/enemigo") {
    bgClass = "bg-enemigo";
  } else if (location.pathname === "/about") {
    bgClass = "bg-about";
  } else if (location.pathname === "/contact") {
    bgClass = "bg-contact";
  }

    return(
        <div>
            <nav>
                <Link to = "/">Home</Link>
                <Link to = "/enemigo">Enemigo</Link>
                <Link to = "/crearenemigo">Crear Enemigo</Link>
                <Link to = "/nivel">Nivel</Link>
                <Link to = "/crearnivel">Crear Nivel</Link>
                <Link to = "/nenemigo">Nivel_Enemigo</Link>
                <Link to = "/cne">Crear Nivel_Enemigo</Link>
            </nav>
        </div>
    )
}

export default Menu