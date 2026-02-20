import Home from './pages/home'
import LoginForm from './components/loginForm';
import withAuth from './hoc/withAuth';
import createAccountPage from './pages/createAccount';
const Homepage = withAuth(Home);
import { Route, Routes } from "react-router-dom";
const App = () => {


  console.log(import.meta.env.VITE_BACKEND_API_URL)

  return (
    <>

      <Routes>

        <Route>

          <Route path="/" element={<LoginForm />} />


          <Route path="/home" element={<Homepage/>} />
        

        </Route>


      </Routes>


    </>
  )
}

export default App
