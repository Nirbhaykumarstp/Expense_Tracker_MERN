import { NavLink } from "react-router"
import { useState } from "react"
const Navigation = () => {
    const [open, setOpen] = useState(false)
    return (
        <>
            <header className="flex justify-center">
                <button className="text-2xl md:hidden" onClick={() => setOpen(true)} aria-label="Open menu"
                    aria-expanded={open}>
                    <Menu size={256} strokeWidth={1} />
                </button>

                {open && <div className="translate-x-full">
                    <ul className="flex flex-row gap-3">
                        <li><NavLink to="/DashBoard">DashBoard</NavLink></li>
                        <li><NavLink to="/AddIncome">AddIncome</NavLink></li>
                        <li><NavLink to="/AddExpense">AddExpense</NavLink></li>
                    </ul>
                </div> && <div>
                        <h2>MyKh₹cha</h2>
                    </div> && <div>
                        <button>Light Mode</button>
                        <button>Account</button>
                    </div>}

                <nav className="hidden md:visible lg:visible">
                    <ul className="flex flex-row gap-3">
                        <li><NavLink to="/DashBoard">DashBoard</NavLink></li>
                        <li><NavLink to="/AddIncome">AddIncome</NavLink></li>
                        <li><NavLink to="/AddExpense">AddExpense</NavLink></li>
                    </ul>
                </nav>
            </header>
        </>
    )
}
export default Navigation