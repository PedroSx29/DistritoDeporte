import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import "/src/components/css/nav.css"
export const Nav = () => {
    return (
        <nav className='nav-bar'>
            <ul className='nav-menu'>
                <li className="logo-item">
                    <a href="">
                        <img src="src/assets/logo_nav.png" alt=""/>
                    </a>
                </li>
                <li>
                    <button>
                        <a href="">Inicio</a>
                    </button>
                </li>
                <li>
                    <button>
                        <a href="">Sobre Nosotros</a>
                    </button>
                </li>
            </ul>
            <ul className='nav-auth'>
                <li className='nav-auth-button'>
                    <button>
                        <a href="">Inicia Sesión</a>
                    </button>
                </li>
                <li className='nav-auth-button'>
                    <button>
                        <a href="">Registrate</a>
                    </button>
                </li>
            </ul>
        </nav>
    )
}

export default Nav
