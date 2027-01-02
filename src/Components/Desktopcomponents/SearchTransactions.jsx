import { Funnel ,Search} from 'lucide-react'
const SearchTransactions = () => {
    return (
        <div className='flex justify-center'>
            <div className='flex gap-2'>
                <Search size={22} strokeWidth={2} />
                <input className='rounded-xl pleft-2' type="text" placeholder="Search category ,date" />
            </div>
            <Funnel size={24} strokeWidth={2} />
        </div>
    )
}
export default SearchTransactions