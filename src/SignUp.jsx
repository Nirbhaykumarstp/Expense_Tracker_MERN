import SignIn from "./SignIn"
import { useState } from "react"
const SignUp = () => {
    const [opnSignIn, SetopnSignIn] = useState(false)
    if (!opnSignIn) {
        return (
            <div className="flex justify-center gap-3 flex-col text-lg lg:text-xl">
                <div className="text-2xl font-semibold text-center ">
                    <h2>Create Your Account</h2>
                </div>
                <form className="flex  flex-col gap-3">
                    <div className="flex justify-center flex-row gap-4">
                        <label htmlFor="name">Name</label>
                        <input type="text" placeholder="Enter Your Name" className="border rounded-lg p-1 input"/>
                    </div>
                    <div className="flex justify-center flex-row gap-4">
                        <label htmlFor="email">Email</label>
                        <input type="email" placeholder="Enter Your email" className="border rounded-lg p-1 input" />
                    </div>
                    <div className="flex justify-center flex-row gap-4">
                        <label htmlFor="password">Password</label>
                        <input type="password" placeholder="Enter Your password"  className="border rounded-lg p-1 input"/>
                    </div>
                    <div className="flex justify-center flex-row gap-4">
                        <label htmlFor="confirmpassword">Confirm Password</label>
                        <input type="password" placeholder="Confirm password" className="border rounded-lg p-1 input"/>
                    </div>
                    <div className="flex justify-center flex-row gap-4">
                    <button className="border rounded-xl w-1/2">SignUp</button>
                    </div>
                    <div className="flex justify-center flex-row gap-4">
                        <label>Already Have an account?</label>
                        <a href="" onClick={(event) => {
                            event.preventDefault(),
                            SetopnSignIn(true)
                        }}>SignIn</a>
                    </div>
                </form>
            </div>
        )
    }
    else{
        return(
            <div>
                <SignIn/>
            </div>
        )
    }

}
export default SignUp