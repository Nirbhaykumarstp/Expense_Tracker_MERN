const Toggle=(props)=>{
  return(
    <div className="flex flex-row gap-2  justify-center border rounded-xl w-full" id="toggle-container">
      <button onClick={()=>{
        props.callback(true)
      }} className="border rounded p-1 w-full">Create a account</button>
      
      <button onClick={()=>{
        props.callback(false)
      }} className="border rounded p-1 w-full">SignIn</button>
    </div>
  )    
}
export default Toggle