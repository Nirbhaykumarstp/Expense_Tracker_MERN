import { useState } from 'react'
// import './App.css'
import SignUp from '../assets/SignUp'
import SignIn from '../assets/SignIn'
import Toggle from '../assets/Toggle'
const App = () => {
  const [openForm, SetopenForm] = useState(true)
  const recieveInfo = (res) => {
    SetopenForm(res)
  }
  if (openForm) {
    return (
      <div className='flex flex-col justify-center align-middle gap-8 lg:flex-row  '>
        <div className='flex flex-col gap-8'>
          <div className='font-bold'>
            <h1>Kharcha Apka, Hisab </h1>
            <h1>MyKha₹cha Ka .</h1>
          </div>
          <div className='text-xl'>
            <p>Chai ho ya cab, shopping ho ya dawai, har kharcha bas kuch seconds mein add karo. </p>
            <p>Amount daalo, category
              chuno, date select karo, aur ho gaya.</p>
          </div>
          <div className='font-semibold'>
            <h1>Likhoge toh Bachega</h1>
          </div>
        </div>
        <div className='flex justify-center gap-3 flex-col border rounded-xl' id="signup">
          <div className='flex justify-center p-3'>
            <Toggle callback={recieveInfo} />
          </div>
          <div>
            <SignUp />
          </div>
        </div>
      </div>
    )
  }
  else {
    return (
      <div className='flex flex-col justify-center align-middle gap-8 lg:flex-row'>
        <div className='flex flex-col gap-8'>
          <div className='font-bold'>
            <h1>Kharcha Apka, Hisab </h1>
            <h1>MyKha₹cha Ka .</h1>
          </div>
          <div className='text-xl'>
            <p>Chai ho ya cab, shopping ho ya dawai, har kharcha bas kuch seconds mein add karo. </p>
            <p>Amount daalo, category
              chuno, date select karo, aur ho gaya.</p>
          </div>
          <div className='font-semibold'>
            <h1>Likhoge toh Bachega</h1>
          </div>
        </div>
        <div className='flex justify-center gap-3 flex-col border rounded-xl' id="signin">
          <div className='flex justify-center p-3'>
            <Toggle callback={recieveInfo} />
          </div>
          <div>
            <SignIn />
          </div>
        </div>
      </div>
    )
  }

}
export default App