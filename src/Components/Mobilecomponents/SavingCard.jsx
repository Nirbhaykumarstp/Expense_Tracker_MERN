import { BanknoteArrowUp,BanknoteArrowDown } from "lucide-react"
const SavingCard=()=>{
    return(
        <div className=" w-2xs bg-green-200 border rounded p-6">
            <div className="flex justify-between">
                <h3>Total Net Savings</h3>
                <label className="text-sm ">67% Saved</label>
            </div>
            <div className="flex">
                <h1 className="font-bold">₹500</h1>
                <p>in September</p>
            </div>
            <div className="flex justify-center gap-2">
                <button className="border rounded-xl p-5"> <BanknoteArrowUp size={24} strokeWidth={2} />Add Income</button>
                <button className="border rounded-xl p-5"><BanknoteArrowDown size={24} strokeWidth={2} />Add Expense</button>
            </div>
        </div>
    )
}
export default SavingCard