import { Download } from "lucide-react"
const ReportsTable = () => {
    return (
        <div className="w-xl flex flex-col gap-8 justify-center border rounded-xl p-6 ">
            <div className="flex justify-between">
                <div>
                    <h2>Monthly Report</h2>
                    <p>summary overview across previous statements</p>
                </div>
                <button className="flex justify-center gap-2 border rounded h-fit p-3">
                    <Download size={20} strokeWidth={2} />
                    <span>Export PDF</span>
                </button>
            </div>
            <div >
                <table className="w-full text-center">
                    <thead className="border">
                        <th>Month</th>
                        <th>Income ₹</th>
                        <th>Expense ₹</th>
                        <th>Balance ₹</th>
                        <th>Saved ₹</th>
                        <th>Status</th>
                    </thead>
                    <tr>
                        <td>september</td>
                        <td>₹200</td>
                        <td>₹300</td>
                        <td>-₹100</td>
                        <td>0</td>
                        <td className="border rounded-2xl">Active<span></span></td>
                    </tr>
                    <tr>
                        <td>October</td>
                        <td>₹200</td>
                        <td>₹300</td>
                        <td>-₹100</td>
                        <td>0</td>
                        <td className="border rounded-2xl">Close<span></span></td>
                    </tr>
                    <tr>
                        <td>November</td>
                        <td>₹200</td>
                        <td>₹300</td>
                        <td>-₹100</td>
                        <td>0</td>
                        <td className="border rounded-2xl">close<span></span></td>
                    </tr>
                    <tr>
                        <td>December</td>
                        <td>₹200</td>
                        <td>₹300</td>
                        <td>-₹100</td>
                        <td>0</td>
                        <td className="border rounded-2xl">close<span></span></td>
                    </tr>
                </table>
            </div>
        </div>
    )
}
export default ReportsTable