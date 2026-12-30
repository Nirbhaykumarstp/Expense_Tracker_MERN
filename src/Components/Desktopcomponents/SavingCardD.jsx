import {PiggyBank,Award} from 'lucide-react'
const SavingCardD=()=>{
    return(
        <div className='flex flex-col gap-4 w-xs border p-6 rounded-xl'>
            <div className='flex justify-between'>
                <h2>Savings</h2>
                <PiggyBank size={24} strokeWidth={2} className='border rounded'/>
            </div>
            <div>
                <h1>₹ <span>200</span></h1>
            </div>
            <hr />
            <div className='flex justify-between'>
                <div className='flex gap-1'>
                    <Award size={24} strokeWidth={2} />
                    <span>32.5% Hight saving Rate</span>
                </div>
                <div>₹<span>200</span>vs Target</div>
            </div>
        </div>
    )
}
export default SavingCardD