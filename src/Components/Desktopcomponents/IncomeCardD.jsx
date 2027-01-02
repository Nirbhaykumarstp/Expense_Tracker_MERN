import {ArrowUpRight,TrendingUp} from 'lucide-react'
const IncomeCardD=()=>{
    return(
        <div className='flex flex-col gap-4 w-xs border p-6 rounded-xl'>
            <div className='flex justify-between'>
                <h2>Income</h2>
                <ArrowUpRight className="border rounded" size={24} strokeWidth={2} />
            </div>
            <div>
                <h1>₹ <span>800</span></h1>
            </div>
            <hr />
            <div className='flex justify-between'>
                <div className='flex gap-1'>
                    <TrendingUp size={24} strokeWidth={2} />
                    <span>+12% from last month</span>
                </div>
                <div><span>3</span>credit recorded</div>
            </div>
    </div>
    )
}
export default IncomeCardD