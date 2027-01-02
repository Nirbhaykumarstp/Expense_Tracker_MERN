const IncomeForm = () => {
    return (
        <div className="border flex flex-col gap-3 p-6 ">
            <div>
                <div className="flex gap-3">
                    <h2>Add Income</h2>
                    <strong className="border rounded-lg p-2">Income</strong>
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
                            <select name="category" id="incm-category" className="w-1/2 p-6 border rounded">
                                <option value="Salary">Salary</option>
                                <option value="Gift">Gift</option>
                                <option value="Bonus">Bonus</option>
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
                    <button className="border rounded p-3 w-1/2">+ Add Income</button>
                </div>
            </form>
        </div>
    )
}
export default IncomeForm