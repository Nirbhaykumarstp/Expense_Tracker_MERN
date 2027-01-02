import Navigation from "./Navigation"
import { NavLink } from "react-router";
import { Menu, X, Funnel, Sun, User, Moon } from 'lucide-react';
import { useState } from "react"
import MonthSelector from "./Mobilecomponents/MonthSelector";
import IncomeCard from './Mobilecomponents/IncomeCard';
import SavingCard from "./Mobilecomponents/SavingCard";
import ExpenseCard from "./Mobilecomponents/ExpenseCard";
import Charts from "./Mobilecomponents/Charts";
import FilterComp from "./Desktopcomponents/FilterComp";
import CurrentMonth from "./Desktopcomponents/CurrentMonth";
import IncomeCardD from "./Desktopcomponents/IncomeCardD";
import ExpenseCardD from "./Desktopcomponents/ExpenseCardD";
import SavingCardD from "./Desktopcomponents/SavingCardD";
import ReportsTable from "./Desktopcomponents/ReportsTable";
import ChartsD from "./Desktopcomponents/ChartsD";
import TotalTransactions from "./Desktopcomponents/TotalTransactions"
import FooterD from "./Desktopcomponents/FooterD";
import AccountDialog from "./MobileComponents/AccountDialog";
const DashBoard = () => {
    const [open, setOpen] = useState(false)
    const [account, setAccount] = useState(false)
    const openMobileNav = () => {
        if (open)
            setOpen(false)
        else
            setOpen(true)
    }
    const openAccount = () => {
        if (account)
            setAccount(false)
        else
            setAccount(true)
    }
    return (
        <div className="flex flex-col">
            <header className="flex justify-between pd-15 sticky top-0 z-50 bg-blue-200 md:bg-green-200 lg:bg-green-200 p-6">
                <button className="text-xl md:hidden lg:hidden" onClick={() => { openMobileNav() }} aria-expanded={open} aria-label="Toggle navigation bar">
                    {open ? <X size={24} strokeWidth={2} /> : <Menu size={24} strokeWidth={2} />}
                </button>

                <h1 className="text-xl">MyKha₹cha</h1>
                <div className="hidden p-6 md:flex lg:flex">
                    <Navigation />
                </div>
                <div className="flex justify-center gap-3">
                    <button className="border rounded-full p-2 lg:p-5  "><Sun size={24} strokeWidth={2} /></button>
                    <button className="border rounded-full p-2 lg:p-5"><Moon size={24} strokeWidth={2} /></button>
                    <button className="border rounded-full p-2 lg:p-5" onClick={() => openAccount()}><User size={24} strokeWidth={2} /></button>
                </div>
            </header>
            <div className="relative">
                {account && <AccountDialog />}
            </div>

            {open && (<div className="bg-green-200 max-w-1/2 p-5 md:idden lg:hidden">
                <nav>
                    <ul className="flex flex-col justify-center align-middle">
                        <li><NavLink to="/DashBoard">DashBoard</NavLink></li>
                        <li><NavLink to="/AddIncome">AddIncome</NavLink></li>
                        <li><NavLink to="/AddExpense">AddExpense</NavLink></li>
                    </ul>
                </nav>
            </div>)}
            <div className="flex flex-col min-h-screen">
                <section id="month-selector" className="p-4 flex justify-center gap-4 mt-10 md:hidden lg:hidden">
                    {<MonthSelector />}
                </section>
                <section id="filter-section" className="border rounded mt-10 p-4 flex justify-center md:hidden lg:hidden">
                    <div className="flex justify-between p-3 w-full">
                        <label htmlFor="date">
                            <input type="date" />
                        </label>
                        <button type="button" className="font-semibold bg-blue-300">
                            Filter<Funnel size={24} strokeWidth={2} />
                        </button>
                    </div>
                </section>
                <section className="desktop-filter hidden p-6 mt-10 lg:flex justify-center">
                    <FilterComp />
                </section>
                <section className="desktop-month hidden p-6 mt-10 lg:flex justify-center">
                    <CurrentMonth />
                </section>
                <section className="desktop-cards hidden md:p-6 md:mt-10 md:flex md:justify-center lg: mt-10 lg:flex lg:justify-center">
                    <div className="w-7xl flex justify-center gap-8">
                        <IncomeCardD />
                        <ExpenseCardD />
                        <SavingCardD />
                    </div>
                </section>
                <section className="desktop-reports p-6 mt-10 hidden justify-center md:flex lg:flex">
                    <div className="w-7xl flex justify-between gap-10">
                        <ReportsTable />
                        <ChartsD />
                    </div>
                </section>
                <section id="cards-info" className="flex justify-center mt-10 max-w-full md:hidden lg:hidden">
                    <SavingCard />
                </section>
                <section id="income-expense" className="flex justify-center align-middle flex-col p-6 md:hidden lg:hidden">
                    <IncomeCard />
                    <ExpenseCard />
                </section>
                <section className="hidden justify-center md:flex lg:flex">
                    <TotalTransactions />
                </section>
                <section id="charts" className="md:hidden lg:hidden">
                    <Charts />
                </section>
                <footer className="mt-10 ">
                    <FooterD />
                </footer>
            </div>
        </div>
    )
}
export default DashBoard