const MonthSelector = () => {
    const months = ['Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    const elem=[]
    months.map((m) => {
        elem.push(<button className="border rounded p-3" key={m}>{m}</button>)
    })
    console.log(elem)
    return elem

}
export default MonthSelector