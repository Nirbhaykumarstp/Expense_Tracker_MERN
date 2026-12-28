import Navigation from "./Navigation"
import { NavLink } from "react-router";
import { Menu, X, Funnel, CalendarDays } from 'lucide-react';
import { useState } from "react"
const DashBoard = () => {
    const [open, setOpen] = useState(false)
    const openMobileNav = () => {
        if (open)
            setOpen(false)
        else
            setOpen(true)
    }
    return (
        <div>
            <header className="flex justify-between bg-blue-200 md:bg-green-200 lg:bg-green-200">
                <button className="text-xl md:hidden lg:hidden" onClick={() => { openMobileNav() }} aria-expanded={open} aria-label="Toggle navigation bar">
                    {open ? <X size={24} strokeWidth={2} /> : <Menu size={24} strokeWidth={2} />}
                </button>

                <h1 className="text-xl">MyKha₹cha</h1>
                <div className="hidden md:flex lg:flex">
                    <Navigation />
                </div>
                <div className="flex justify-center gap-2">
                    <button className="border rounded">Light Mode</button>
                    <button className="border rounded">MY Account</button>
                </div>
            </header>
            {open && (<div className="bg-green-200 md:idden lg:hidden">
                <nav>
                    <ul className="flex flex-col justify-center align-middle">
                        <li><NavLink to="/DashBoard">DashBoard</NavLink></li>
                        <li><NavLink to="/AddIncome">AddIncome</NavLink></li>
                        <li><NavLink to="/AddExpense">AddExpense</NavLink></li>
                    </ul>
                </nav>
            </div>)}
            <section id="filter-section">
                <div className="flex justify-between p-5">
                    <label htmlFor="date">
                        <input type="date" />
                    </label>
                    <label htmlFor="filter">
                        <Funnel size={24} strokeWidth={2} />
                        <label htmlFor="funnel">Funnel</label>
                    </label>
                </div>
            </section>
        </div>
    )
}
export default DashBoard