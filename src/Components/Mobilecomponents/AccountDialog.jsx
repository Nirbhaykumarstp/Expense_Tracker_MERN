import { User, LogOut } from 'lucide-react'
const AccountDialog = () => {
    return (
        <div className='w-fit border p-4 flex flex-col gap-3 absolute right-0 z-50 bg-white md:w-xl lg:w-xs'>
            <div className='flex gap-2'>
                <div className='flex items-center'> 
                    <User size={24} strokeWidth={2} />
                </div>
                <div className='flex flex-col'>
                    <strong>Nirbhay Kumar</strong>
                    <small>nirbhaykumarstp59@gmail.com</small>
                </div>
            </div>
            <hr />
            <div className='flex p-4'>
                <LogOut size={24} strokeWidth={2} />
                <button>Logout</button>
            </div>
        </div>
    )
}
export default AccountDialog