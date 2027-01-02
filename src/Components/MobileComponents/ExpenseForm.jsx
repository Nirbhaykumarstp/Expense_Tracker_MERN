const ExpenseForm = () => {
    return (
        <div className="border flex flex-col gap-3 p-6 ">
            <div>
                <div className="flex gap-3">
                    <h2>Add Expense</h2>
                    <strong className="border rounded-lg p-2">Expense</strong>
                </div>
                <div>
                    <p>Record Your earning and inflows</p>
                </div>
            </div>
            <form action="" className="flex gap-3 flex-col justify-center">
                <div className="flex flex-col gap-3">
                    <div className="flex flex-col justify-center">
                        <div className="text-center">
                            <label htmlFor="amount">Amount</label>
                        </div>
                        <div className="w-full text-center">
                            <input type="text" placeholder="Enter the amount" className="p-6 border rounded" />
                        </div>
                    </div>
                </div>
                <div className="flex flex-col gap-3">
                    <div className="flex flex-col justify-center">
                        <div className="text-center">
                            <label htmlFor="category">Category</label>
                        </div>
                        <div className="w-full text-center">
                            <select name="category" id="expns-category" className="w-1/2 p-6 border rounded">
                                <option value="Entertainment">Entertainment</option>
                                <option value="Medicine">Medicine</option>
                                <option value="Travel">Travel</option>
                                <option value="Food">Food</option>
                                <option value="Stay">Stay</option>
                                <option value="Shopping">Shopping</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col gap-3">
                    <div className="flex flex-col justify-center">
                        <div className="text-center">
                            <label htmlFor="category">Date</label>
                        </div>
                        <div className="w-full text-center">
                            <input type="date" className="p-6 border rounded "/>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col gap-3">
                    <div className="flex flex-col justify-center">
                        <div className="text-center">
                            <label htmlFor="title">Title</label>
                        </div>
                        <div className="w-full text-center">
                            <input type="text" className="p-6 border rounded " placeholder="Enter the Title for the category"/>
                        </div>
                    </div>
                </div>
                <div className="text-center">
                    <button className="border rounded p-3 w-1/2">+ Add Expense</button>
                </div>
            </form>
        </div>
    )
}
export default ExpenseForm