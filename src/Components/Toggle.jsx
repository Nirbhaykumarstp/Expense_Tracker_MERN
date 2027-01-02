const Toggle=(props)=>{
    return(
        <div className="flex justify-center flex-row gap-5 border rounded">
            <button onClick={()=>{props.callback(false)}} className="border rounded">New To Mykha₹cha</button>
            <button onClick={()=>{props.callback(true)}} className="border rounded">SignIn</button>
        </div>
    )
}
export default Toggle