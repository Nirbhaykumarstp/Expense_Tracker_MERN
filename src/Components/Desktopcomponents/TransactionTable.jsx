const TransactionTable=()=>{
    return(
        <div>
            <table className="w-full text-center border rounded-xl">
                <thead>
                    <th>Date</th>
                    <th>Category</th>
                    <th>Amount</th>
                    <th>Action</th>
                </thead>
                <tr>
                    <td>2 sep</td>
                    <td>Entertainment</td>
                    <td>200</td>
                    <td><button>:</button></td>
                </tr>
                <tr>
                    <td>4 sep</td>
                    <td>Food</td>
                    <td>200</td>
                    <td><button>:</button></td>
                </tr>
                <tr>
                    <td>2 sep</td>
                    <td>salary</td>
                    <td>600</td>
                    <td><button>:</button></td>
                </tr>
            </table>
        </div>
    )
}
export default TransactionTable