import {ArrowUp} from 'lucide-react'
const IncomeCard=()=>{
    return(
        <div className='w-full border rounded mt-10 p-6'>
            <div className='flex justify-between'>
                <h4>INCOME</h4>
                <label className='rounded-full border'><ArrowUp size={24} strokeWidth={2} /></label>
            </div>
            <div>
                <h1>₹800</h1>
            </div>
            <div>contribution</div>
        </div>
    )
}
export default IncomeCard