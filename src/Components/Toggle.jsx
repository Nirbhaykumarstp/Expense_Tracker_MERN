import { useState } from "react"
const Toggle=()=>{
    const[isUser,SetisUser]=useState(false)
    return(
        <div>
            <button onClick={()=>SetisUser(false)} val={isUser}>New To Mykha₹cha</button>
            <button onClick={()=>SetisUser(true)} val={isUser}>SignIn</button>
        </div>
    )
}
export default Toggle