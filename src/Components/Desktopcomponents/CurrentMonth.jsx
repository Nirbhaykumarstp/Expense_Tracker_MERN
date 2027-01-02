import {ShieldCheck} from 'lucide-react'
const CurrentMonth = () => {
    return (
        <div className="flex justify-between w-7xl ">
            <div>
                <h1><span>September 2026</span></h1>
                <p>Performance overview of the selected statement Period</p>
            </div>
            <div className="border rounded-xl h-fit p-5 flex gap-2">
                <ShieldCheck size={24} strokeWidth={2} />
                <span> All accounts reconsiled</span>
            </div>
        </div>
    )
}
export default CurrentMonth