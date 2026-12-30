import { ArrowDown } from "lucide-react"
const ExpenseCard=()=>{
    return(
        <div className='border rounded mt-10 p-6 w-full'>
            <div className='flex justify-between'>
                <h4>EXPENSE</h4>
                <label className='rounded-full border'><ArrowDown size={24} strokeWidth={2} /></label>
            </div>
            <div>
                <h1>₹300</h1>
            </div>
            <div>contribution</div>
        </div>
    )
}
export default ExpenseCard