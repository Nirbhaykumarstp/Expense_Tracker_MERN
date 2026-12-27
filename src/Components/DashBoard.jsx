import Navigation from "./Navigation"
const DashBoard = () => {
    return (
        <div>
            <div className="flex justify-between">
                <h1>MyKh₹cha</h1>
                <Navigation />
                <div className="flex justify-center gap-2">
                    <button>Light Mode</button>
                    <button>MY Account</button>
                </div>
            </div>
            <h1>DashBoard</h1>
        </div>
    )
}
export default DashBoard