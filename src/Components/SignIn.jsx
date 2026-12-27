import { useNavigate } from "react-router"
const SignIn = () => {
    const navigate=useNavigate()
    return (
        <>
            <form className="flex justify-center flex-col gap-2">
                <div className="flex flex-col gap-2">
                    <label htmlFor="email">Email</label>
                    <input type="email" placeholder="Enter Your Email" required />
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="pass">Password</label>
                    <input type="password" placeholder="Enter Your password" required/>
                </div>
                <div className="flex flex-col gap-2">
                    <button type="button" onClick={() => {
                        navigate("/DashBoard")
                    }} className="border rounded-xl">SignIn</button>
                </div>
            </form>
        </>
    )
}
export default SignIn