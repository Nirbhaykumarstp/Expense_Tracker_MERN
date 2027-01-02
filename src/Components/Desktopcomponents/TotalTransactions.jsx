import SearchTransactions from './SearchTransactions'
import TransactionTable from './TransactionTable'
const TotalTransactions = () => {
    return (
        <div className='border p-6 mt-10 rounded-xl flex flex-col gap-4'>
            <div className='flex justify-between w-7xl '>
                <div>
                    <h2>Total Transactions</h2>
                    <p>Detailed list of recorded inflows and payouts for <span>september</span></p>
                </div>
                <div>
                    <SearchTransactions />
                </div>
            </div>
            <div>
                <TransactionTable />
            </div>
            <div className='flex justify-between'>
                <div><p>Showing <strong>4</strong> of <strong>4</strong> recorded Transactions</p></div>
                <div className='flex gap-2'>
                    <button className='border rounded p-2'>Previous</button>
                    <p>Page <strong>1</strong> of <strong>1</strong></p>
                    <button className='border rounded p-2'>Next</button>
                </div>
            </div>
        </div>
    )
}
export default TotalTransactions