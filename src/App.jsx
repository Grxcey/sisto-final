import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import Menu from './components/Menu';
import{BrowserRouter, Routes, Route } from "react-router";
import User from "./pages/User";
import Service from "./pages/Service";
import Home from "./pages/Home";
import Booking from "./pages/Booking";
import Reminder from "./pages/Reminder";
import Staff from "./pages/Staff";
import SignIn from './pages/SignIn';

function App() {
  return (
    <>
     <div className='App-content'> 
     <BrowserRouter>
      <Menu />
     <Routes>
        <Route path= "/" element={<Home />} />
        <Route path ="/booking" element={<Booking />} />
         <Route path ="/reminder" element={<Reminder />} />
        <Route path ="/user" element={<User/>} />
        <Route path ="/services" element={<Service />} />
        <Route path ="/staff" element={<Staff />} />
        <Route path ="/signIn" element={<SignIn />} />
     </Routes>
     </BrowserRouter>
     </div>
    </>
  );
}

export default App;
