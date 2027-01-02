const ExpenseCardD = () => {
    return (
        <div className="border w-xl p-6 flex flex-col  gap-2">
            {/* <div className="flex gap-3">
                <h2>Add Income</h2>
                <span className="border rounded-xl p-3">Income</span>
            </div>
            <div>
                <p>Record your earning Salary and Inflows</p>
            </div> */}
            <div className="flex flex-col justify-center">
                <div className="flex flex-col justify-center">
                    <div className="flex gap-3">
                        <h2>Add Expense</h2>
                        <small className="border rounded-xl p-3 h-fit"> Expense</small>
                    </div>
                    <div>
                        <p>Record your day-to-day outgoings</p>
                    </div>
                </div>
                <form action="" className="flex justify-center ">
                    <div className="flex justify-center flex-col w-full gap-4 p-4">
                        <div className="flex justify-between">
                            <span>Amount ₹</span>
                            <small className="border rounded-xl p-3">INR ₹</small>
                        </div>
                        <div>
                            <input type="number" placeholder="Enter The amount " className="w-full border p-5 rounded" />
                        </div>
                        <div className="flex justify-between w-full">
                            <div className="flex flex-col gap-3 w-1/2">
                                <span>Category</span>
                                <select name="category" id="expns-category" className="w-xs/2 p-6 border rounded">
                                    <option value="Entertainment">Entertainment</option>
                                    <option value="Medicine">Medicine</option>
                                    <option value="Travel">Travel</option>
                                    <option value="Food">Food</option>
                                    <option value="Stay">Stay</option>
                                    <option value="Shopping">Shopping</option>
                                </select>
                            </div>
                            <div className="flex flex-col gap-3">
                                <div className="flex justify-between">
                                    <span>Date</span>
                                    <small className="border rounded-xl p-2">Today</small>
                                </div>
                                <input type="date" className="border rounded p-3" />
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <div className="flex justify-between">
                                <label>Title/Source</label>
                                <label>optional</label>
                            </div>
                            <input type="text" placeholder="Enter the Titale for Income" className="border rounded p-5" />
                        </div>
                        <div className="text-center">
                            <button className="border w-full p-5 rounded">+ Add Expense</button>
                        </div>
                    </div>

                </form>
            </div>
        </div>
    )
}
export default ExpenseCardD