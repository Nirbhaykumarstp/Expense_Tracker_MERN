import Navigation from "./Navigation"
import { NavLink } from "react-router";
import { Menu, X, Funnel, Sun, User } from 'lucide-react';
import { useState } from "react"
import MonthSelector from "./MonthSelector";
import IncomeCard from './IncomeCard';
import SavingCard from "./SavingCard";
import ExpenseCard from "./ExpenseCard";
import Charts from "./Charts";
const DashBoard = () => {
    const [open, setOpen] = useState(false)
    const openMobileNav = () => {
        if (open)
            setOpen(false)
        else
            setOpen(true)
    }
    return (
        <div className="flex flex-col min-h-dvh">
            <header className="flex justify-between p-6 sticky top-0 z-50 bg-blue-200 md:bg-green-200 lg:bg-green-200">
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
            <div className="flex flex-col">
                <section id="month-selector" className="p-4 flex justify-center gap-4 mt-10">
                    {<MonthSelector />}
                </section>
                <section id="filter-section" className="border rounded mt-10 p-4 flex justify-center">
                    <div className="flex justify-between p-3  w-full">
                        <label htmlFor="date">
                            <input type="date" />
                        </label>
                        <button type="button" className="font-semibold bg-blue-300">
                            Filter<Funnel size={24} strokeWidth={2} />
                        </button>
                    </div>
                </section>
                <section id="cards-info" className="flex justify-center mt-10 max-w-full">
                    <SavingCard />
                </section>
                <section id="income-expense" className="flex justify-center align-middle flex-col p-6">
                    <IncomeCard />
                    <ExpenseCard />
                </section>
                <section id="charts">
                    <Charts />
                </section>
            </div>
        </div>
    )
}
export default DashBoard