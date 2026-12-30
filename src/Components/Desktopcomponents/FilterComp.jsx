import { SlidersHorizontal} from 'lucide-react'
const FilterComp = () => {
    return (
        <div className="flex gap-60 border rounded-xl p-6 w-7xl">
            <div className="flex justify-center align-middle gap-2 flex-col">
                <div className='flex  gap-2'>
                    <SlidersHorizontal size={24} strokeWidth={2} />
                    <h2>Filter & Data Range</h2>
                </div>
                <div>
                    <p>Filter your cash flow by calendar month or custom date windows.</p>
                </div>
            </div>
            <div className="flex justify-center flex-col gap-6 p-5">
                <div className="flex gap-6">
                    <div>
                        <label htmlFor="month">Select month:</label>
                        <select name="month" id="month">
                            <option value="January">January</option>
                            <option value="Febraury">Febraury</option>
                            <option value="March">March</option>
                            <option value="April">April</option>
                            <option value="May">May</option>
                            <option value="June">June</option>
                            <option value="July">July</option>
                            <option value="August">August</option>
                            <option value="Seotember">Seotember</option>
                            <option value="October">October</option>
                            <option value="November">November</option>
                            <option value="December">December</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="fromdate">From:</label>
                        <input type="date" />
                    </div>
                    <div>
                        <label htmlFor="todate">To:</label>
                        <input type="date" />
                    </div>
                </div>
                <div className="flex gap-8">
                    <button type="button" className="border rounded p-4 ">Apply Filter</button>
                    <button type="button" className="border rounded p-4">Reset</button>
                </div>
            </div>

        </div>
    )
}
export default FilterComp