import {ArrowDownRight,TrendingDown} from 'lucide-react'
const ExpenseCardD = () => {
    return (
        <div className='flex flex-col gap-4 w-xs border p-6 rounded-xl'>
            <div className='flex justify-between'>
                <h2>Expense</h2>
                <ArrowDownRight className="border rounded" size={24} strokeWidth={2} />
            </div>
            <div>
                <h1>₹ <span>300</span></h1>
            </div>
            <hr />
            <div className='flex justify-between'>
                <div className='flex gap-1'>
                    <TrendingDown size={24} strokeWidth={2} />
                    <span>37.5% of Total inflow</span>
                </div>
                <div><span>3</span>under budget limit</div>
            </div>
        </div>
    )
}
export default ExpenseCardD