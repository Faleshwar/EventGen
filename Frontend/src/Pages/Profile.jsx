import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import icon from '../assets/img/icon.png'
import { jwtDecode } from 'jwt-decode'
import BASE_URL from '../util/Url'
import { Link } from 'react-router-dom'
import Spinner from '../Components/Spinner'

const Profile = () => {

  const [email, setEmail] = useState(jwtDecode(localStorage.getItem("token")).sub);
  const [role, setRole] = useState(jwtDecode(localStorage.getItem("token")).role);
  const [loading, setLoading] = useState(true);
  const [details, setDetails] = useState(null);



  const fetchDetails = async () => {
    setLoading(true);
    try {

      const req = await fetch(`${BASE_URL}/user/details?email=${email}`, {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${localStorage.getItem('token')}`,
          "Content-Type": "application/json"
        },
      });

      const res = await req.json();
      if (res !== null && res.status === "failed") {
      } else {
        setDetails(res);
      }


    } catch (err) {
      console.log(err);
    }finally{
      setLoading(false);
    }
  }

  useEffect(() => { 
   
    fetchDetails();

   }, [])

  return (
    <>
      <Header />
      {loading?<Spinner/>:<div className='min-h-screen'>
        <div className="container flex gap-5 mx-auto w-6xl bg-gray-300 mt-10 rounded px-5 py-8 justify-center gap-x-50">
          {/* <div className="container flex mx-auto w-6xl mt-10 rounded px-5 py-8"> */}
          <div className="img">
            <div className="img-cont bg-yellow-200  w-[300px] h-[300px] rounded-full">
              <img className='w-full h-full rounded-full object-fit' src={icon} alt="" />
            </div>
            <div className="short-info text-center mt-5 text-2xl">
              <p className='font-bold'>{email}</p>
              <p className='font-semibold mt-2'>{`${role.substring(5).at(0)}${role.substring(6).toLowerCase()}`}</p>
              {!details? <div><Link to={'/userd-form'} className='mt-5 px-2 py-1 text-sm bg-amber-500 font-semibold hover:bg-amber-600 rounded text-white cursor-pointer'>Add More Details</Link></div>:null}
            </div>

          </div>
          {loading?<p className='text-center font-bold text-lg'>Loading...</p>: details && <div className="info flex flex-col gap-y-10 mt-10 ml-5 text-xl font-bold">
            <div>Name : {details.name} </div>
            <div>Email : {email} </div>
            <div>Gender : {details.gender}</div>
            <div>Phone : {details.phone}</div>
            <div>Address : {details.address} </div>
            <div><Link to={'/userd-edit'} state={{ id: details.id }} className='px-2 py-1 bg-amber-500 font-semibold hover:bg-amber-600 rounded text-white cursor-pointer'>Edit</Link></div>
          </div>}

        </div>
      </div>}
      <Footer />
    </>
  )
}

export default Profile
