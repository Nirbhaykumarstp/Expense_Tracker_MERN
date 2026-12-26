import Header from "./Header"
import Hero from "./Hero"
import SignIn from "./SignIn"
import SignUp from "./SignUp"
import Toggle from "./Toggle"
import { useState } from "react"
const App = () => {
    const [isUser, SetisUser] = useState(false)
    const update = (res) => {
        SetisUser(res)
    }
    if (!isUser) {
        return (
            <>
                <Header />
                <div className="page-wrapper">
                    <div>
                        <Hero />
                    </div>
                    <div className="min-h-dvh flex flex-col gap-2 lg:justify-center lg:align-middle">
                        <div className="flex justify-center">
                            <Toggle callback={update} />
                        </div>
                        <div className="flex justify-center">
                            <SignUp callback={update} />
                        </div>
                    </div>
                </div>
            </>
        )
    }
    else {
        return (
            <>
                <Header/>
                <div className="page-wrapper">
                    <div>
                        <Hero />
                    </div>
                    <div className="min-h-dvh flex flex-col gap-2 lg:justify-center lg:align-middle">
                        <div className="flex justify-center">
                            <Toggle callback={update} />
                        </div>
                        <div className="flex justify-center ">
                            <SignIn />
                        </div>
                    </div>
                </div>
            </>
        )
    }


}
export default App