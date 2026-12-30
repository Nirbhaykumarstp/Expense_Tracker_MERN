import SearchTransactions from './SearchTransactions'
import TransactionTable from './TransactionTable'
const TotalTransactions = () => {
    return (
        <div>
            <div className='flex justify-between w-7xl p-6 mt-10'>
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
        </div>
    )
}
export default TotalTransactions