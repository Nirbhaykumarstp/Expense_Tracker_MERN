const SignIn=()=>{
    return(
        <>
            <form >
                <label htmlFor="email">Email</label>
                <input type="email" placeholder="Enter Your Email" />
                <label htmlFor="pass">Password</label>
                <input type="password"  placeholder="Enter Your password"/>
                <button onClick={(event)=>{
                    event.preventDefault()
                }}>SignIn</button>
            </form>
        </>
    )
}
export default SignIn