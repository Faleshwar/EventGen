import { Link, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import {  useContext, useEffect, useState } from "react";
import { AuthContext } from "../Auth/AuthContext";


const Header = () => {

  const {logout} = useContext(AuthContext);
  const {user} = useContext(AuthContext);
  const [profileIcon, setProfileIcon] = useState(null);
  
  const navigate = useNavigate();

  const handleClick = () => {

    navigate('/login');
  }

  const getIcon = ()=>{
    const token = localStorage.getItem("token");
    
    let icon = null;
    if(token!=null){
      setProfileIcon(jwtDecode(token).sub.at(0).toUpperCase());
    }
  }

  const handleSignup = () => {
    navigate("/signup")
  }

  const handleLogout = () => {
    logout();
    setProfileIcon("")
    window.location.href = "/";
  }

  const handleBookedEventBtn =  ()=>{
  
      navigate("/booked-events")
  }

  useEffect(()=>{
    
    getIcon();
  }, [])

  return (
    <>
      <header className=" shadow p-4 flex justify-between bg-gradient-to-r from-blue-400 to-pink-400 sticky top-0 z-10">
        <div className="logo text-xl text-white font-bold">EventGen</div>
        <div className="links flex gap-3 ml-4 text-white">
          <Link className="font-semibold" to={"/"}>Home</Link>
          <Link className="font-semibold hover:text-black" to={"/"}>About</Link>
          <Link className="font-semibold hover:text-black" to={"/"}>Contact</Link>
          <Link className="font-semibold hover:text-black" to={"/events"}>Eevnts</Link>
          {(user?.role==="ROLE_ORGANIZER") && <Link className="font-semibold hover:text-black" to={"/my-events"}>My Events</Link>}
          {(user?.role==="ROLE_ORGANIZER") && <Link className="font-semibold hover:text-black" to={"/event-form"}>Create Event</Link>}


        </div>
        <div className="action">
          {!user && <button onClick={handleClick} className="mx-2 bg-black text-white px-4 py-1 rounded-md hover:scale-105 font-semibold cursor-pointer">Login</button>}
          {!user && <button onClick={handleSignup} className="bg-blue-500 text-white px-4 py-1 rounded-md hover:scale-105 font-semibold cursor-pointer">Sign Up</button>}
          {user && <button onClick={handleBookedEventBtn} className="bg-blue-500 text-white px-4 py-1 rounded-md hover:scale-105 font-semibold cursor-pointer mr-3">Booked Events</button>}
          {user && <button onClick={handleLogout} className="bg-white text-red-500 px-4 py-1 rounded-md hover:scale-105 font-semibold cursor-pointer">Log Out</button>}
          {user && <Link to={'/profile'} className="inline-block mx-2"> <div className="bg-white text-orange-400 w-8 h-8 rounded-[1000px] hover:scale-105 font-semibold cursor-pointer flex justify-center items-center">
            <span>{profileIcon}</span>
            </div></Link>}

        </div>
         
      </header>
    </>
  )
}

export default Header
