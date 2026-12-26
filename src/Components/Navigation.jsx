import { NavLink } from "react-router"
const Navigation = () => {
    return (
        <>
            <header>
                <nav>
                    <ul>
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