import { NavLink } from "react-router"
const Navigation = () => {
    return (
        <>
            <div className="flex justify-center">
                <nav>
                    <ul className="flex flex-row justify-center align-middle gap-3">
                        <li className="hover:text-gray-200 text-xl"><NavLink to="/DashBoard">DashBoard</NavLink></li>
                        <li className="hover:text-gray-200 text-xl"><NavLink to="/AddIncome">AddIncome</NavLink></li>
                        <li className="hover:text-gray-200 text-xl"><NavLink to="/AddExpense">AddExpense</NavLink></li>
                    </ul>
                </nav>
            </div>
        </>
    )
}
export default Navigation