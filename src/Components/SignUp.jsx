import { useNavigate } from "react-router"

const SignUp = (props) => {
    const navigate=useNavigate()
    return (
        <>
            <form className="flex justify-center flex-col gap-2">
                <div className="flex flex-col gap-2">
                    <label htmlFor="name">Name</label>
                    <input type="text" placeholder="Enter Your Name" required/>
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="email">Email</label>
                    <input type="email" placeholder="Enter Your Email" required/>
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="pass">Password</label>
                    <input type="password" placeholder="Enter Your Password" required />
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="checkpass">Confirm Password</label>
                    <input type="password" placeholder="confirm Password" required/>
                </div>
                <div className="flex flex-col gap-2">
                    <button type="button" onClick={() => {
                        navigate('/DashBoard')
                    }} className="border rounded-xl">SignUp</button>
                    <div>
                        <label htmlFor="signin">New To myKha₹cha ?</label>
                        <a href="" onClick={(event)=>{
                            event.preventDefault(),
                            props.callback(true)
                        }}>SignIn</a>
                    </div>
                </div>
            </form>
        </>
    )
}
export default SignUp