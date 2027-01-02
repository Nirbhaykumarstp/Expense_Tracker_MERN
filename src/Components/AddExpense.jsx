import { NavLink } from "react-router"
import { X, Menu, Sun, User } from 'lucide-react'
import Navigation from "./Navigation"
import { useState } from "react"
import ExpenseForm from "./MobileComponents/ExpenseForm"
import ExpenseFormD from './DesktopComponents/ExpenseFormD'
const AddExpense = () => {

    const [open, setOpen] = useState(false)
    const openMobileNav = () => {
        if (open)
            setOpen(false)
        else
            setOpen(true)
    }
    return (
        <div>
            <header className="flex justify-between pd-15 sticky top-0 z-50 bg-blue-200 md:bg-green-200 lg:bg-green-200">
                <button className="text-xl md:hidden lg:hidden" onClick={() => { openMobileNav() }} aria-expanded={open} aria-label="Toggle navigation bar">
                    {open ? <X size={24} strokeWidth={2} /> : <Menu size={24} strokeWidth={2} />}
                </button>

                <h1 className="text-xl">MyKha₹cha</h1>
                <div className="hidden p-6 md:flex lg:flex">
                    <Navigation />
                </div>
                <div className="flex justify-center gap-2">
                    <button className="border rounded-full md:rounded-xl lg:rounded-xl"><label htmlFor="light/dark" className="hidden md:visible lg:visible">Light</label><Sun size={24} strokeWidth={2} /></button>
                    <button className="border rounded-full md:rounded-xl lg:rounded-xl"><label htmlFor="user" className="hidden md:visible lg:visible">Account</label><User size={24} strokeWidth={2} /></button>
                </div>
            </header>
            {open && (<div className="bg-green-200 max-w-1/2 p-5 md:idden lg:hidden">
                <nav>
                    <ul className="flex flex-col justify-center align-middle">
                        <li><NavLink to="/DashBoard">DashBoard</NavLink></li>
                        <li><NavLink to="/AddIncome">AddIncome</NavLink></li>
                        <li><NavLink to="/AddExpense">AddExpense</NavLink></li>
                    </ul>
                </nav>
            </div>)}
            <section id="mobile-form" className="flex justify-center items-center min-h-dvh md:hidden lg:hidden">
                <ExpenseForm/>
            </section>
            <section id="desktop-form" className=" hidden md:lg:flex justify-center items-center min-h-dvh">
                <ExpenseFormD/>
            </section>
        </div>
    )
}
export default AddExpense