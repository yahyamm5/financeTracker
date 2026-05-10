import { Route, Routes } from "react-router-dom"
import HomePage from "./Pages/HomePage"
import LoginPage from "./Pages/LoginPage"
import RegisterPage from "./Pages/RegisterPage"
import Accounts from "./Pages/Accounts"
import ChartsView from "./components/ChartsView"
import CreateAccountForm from "./components/CreateAccountForm"
import CreateChartForm from "./components/CreateChartForm"

function App() {

  return (
    <Routes>
      <Route path="/" element={<HomePage/>} />
      <Route path="/login" element={<LoginPage/>}/>
      <Route path="register" element={<RegisterPage/>} />
      <Route path="/myAccounts" element={<Accounts/>}/>
      <Route path="/charts/:accountId" element={<ChartsView/>} />
      <Route path="/test/accounts" element={<CreateAccountForm/>} />
      <Route path="/test/charts" element={<CreateChartForm/>} />
    </Routes>
  )
}

export default App
