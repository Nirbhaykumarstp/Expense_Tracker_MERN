import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import { Route, Routes } from 'react-router'
import DashBoard from './DashBoard.jsx'
import AddIncome from './AddIncome.jsx'
import AddExpense from './AddExpense.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}></Route>
        <Route path="/DashBoard" element={<DashBoard />} />
        <Route path="/AddIncome" element={<AddIncome />} />
        <Route path="/AddExpense" element={<AddExpense />} />
      </Routes>
      {/* <App /> */}
    </BrowserRouter>
  </StrictMode>,
)
