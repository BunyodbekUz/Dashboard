import React from 'react'
import HomeWrapper from './HomeWrapper'
import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { FaBars } from 'react-icons/fa';

export default function Home({ children }) {

    const state = useSelector((state) => state.buttons.task);

    console.log(state);


    return (
        <HomeWrapper>
            <aside className='p-2' style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <img width={310} src="https://pr.uz/wp-content/uploads/2022/10/new-express-24-884h433.jpg" alt="" />

                <nav>
                    {
                        state.map((item, index) => {
                            return <NavLink
                                to={item.to}
                                className={({ isActive }) =>
                                    isActive ? "bg-dark button btn text-white border-0" : "btn bg-white button border-0 text-dark"
                                }
                            >
                                <span>{item.icon}</span> <div><h5>{item.title}</h5><p>{item.text}</p></div>
                            </NavLink>
                        })
                    }
                </nav>
            </aside>
            <main className='shadow'>
                <header className='shadow px-4'>
                    <button className='btn bg-white bg-dark border-0'><FaBars /></button>

                    <div className='d-flex'>
                        <p style={{margin: '0'}}>Bunyodbek Xo'jamurodov</p>
                    </div>
                </header>
                <section>{children}</section>
            </main>
        </HomeWrapper>
    )
}
