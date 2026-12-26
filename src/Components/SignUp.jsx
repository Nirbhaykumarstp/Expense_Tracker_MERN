const SignUp=()=>{
    return(
        <>
            <form>
                <label htmlFor="name">Name</label>
                <input type="text" placeholder="Enter Your Name" />
                <label htmlFor="email">Email</label>
                <input type="email" placeholder="Enter Your Email" />
                <label htmlFor="pass">Password</label>
                <input type="password"  placeholder="Enter Your Password" />
                <label htmlFor="checkpass">Confirm Password</label>
                <input type="password" placeholder="confirm Password"/>
                <button onClick={(event)=>{
                    event.preventDefault()
                }}>SignUp</button>
            </form>
        </>
    )
}
export default SignUp