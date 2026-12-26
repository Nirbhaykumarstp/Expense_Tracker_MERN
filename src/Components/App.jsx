import SignIn from "./SignIn"
import SignUp from "./SignUp"
import Toggle from "./Toggle"

const App=(props)=>{
    console.log(props.val)
    if(!props.val)
    {
        return(
        <>
            <Toggle/>
            <div>
                <SignUp/>
            </div>
        </>
        )
    }
    else{
        return(
        <>
            <Toggle/>
            <div>
                <SignIn/>
            </div>
        </>
        )
    }

    
}
export default App