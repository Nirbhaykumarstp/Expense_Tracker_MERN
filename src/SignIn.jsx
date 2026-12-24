const SignIn = () => {
    console.log("signIn called")
    return (
        <div className="flex justify-center flex-col gap-3 text-lg lg:text-xl">
            <div className="text-2xl font-semibold ">
                <h2>SignIn to MyKha₹cha</h2>
            </div>
            <form className="flex  flex-col gap-3">
                <div className="flex justify-center flex-row gap-4">
                    <label htmlFor="email">Email</label>
                    <input type="email" placeholder="Enter your Email" className="border rounded-lg p-1 input" />
                </div>
                <div className="flex justify-center flex-row gap-4">
                    <label htmlFor="password">Password</label>
                    <input type="password" placeholder="Enter your password" className="border rounded-lg p-1 input"/>
                </div>
                <div className="flex justify-center flex-row gap-4">
                    <button onClick={(event)=>{
                        event.preventDefault()
                    }} className="border rounded-xl p-1 w-full">SignIn</button>
                </div>
            </form>
        </div>
    )
}
export default SignIn