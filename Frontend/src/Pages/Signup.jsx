import React, { useContext, useEffect, useState } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import BASE_URL from '../util/Url';
import { AuthContext } from '../Auth/AuthContext';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [singupDetails, setSignupDetails] = useState({ email: '', password: '', name: '' });
  const [signupMsg, setSignupMsg] = useState({ err: false, msg: '' })
  const [validationErr, setValidationErr] = useState({ err: false, nameMsg: '', emailMsg: '', passMsg: '' });
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  // Validations

  function validateName(e) {
    const val = e.target.value;
    setSignupDetails({ ...singupDetails, name: val });
    // Validate name
    if (!val) {
      setValidationErr({ ...validationErr, err: true, nameMsg: 'Name is required' });
      return true;
    }
    else if (val.length < 4) {
      setValidationErr({ ...validationErr, err: true, nameMsg: 'Name must be atleast 4 characters' });
      return true;
    } else if (/\d+/.test(val) || /[!@#$%^&*=()]/.test(val)) {
      setValidationErr({ ...validationErr, err: true, nameMsg: 'Name cannot contain any digit or specail character' })
      return true;
    }
    setValidationErr({ ...validationErr, err: false, nameMsg: '' })
    return false;
  }

  function validateEmail(e) {
    const val = e.target.value;
    setSignupDetails({ ...singupDetails, email: val });
    // Validate email
    if (!val) {
      setValidationErr({ ...validationErr, err: true, emailMsg: 'Email is required' });
      return true;
    } else if (!(/^([a-zA-Z0-9_\-\.])+@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5}$)/.test(val))) {
      setValidationErr({ ...validationErr, err: true, emailMsg: 'Please provide valid email' });
      return true;
    }
    setValidationErr({ ...validationErr, err: false, emailMsg: '' })
    return false;
  }

  function validatePassword(e) {
    const val = e.target.value;
    setSignupDetails({ ...singupDetails, password: val });
    // Validate password
    if (!val) {
      setValidationErr({ ...validationErr, err: true, passMsg: 'Password is required' })
      return false;
    }

    // else if(!(/^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[@#$%^&-+=()])(?=\S+$).{8,20}$/.test(val))){
    //   setValidationErr({...validationErr,err: true, passMsg: `Password must be at least 8 characters long and include 
    // one uppercase letter, one lowercase letter, one number, and one special character.`});

    //   return false;
    // }
    setValidationErr({ ...validationErr, err: false, passMsg: '' })
    return true;
  }

  const handleSignup = async (e) => {
    e.preventDefault();

    if (validationErr.err) return null;
    try {

      const req = await fetch(`${BASE_URL}/auth/register`, {
        method: "POST",
        headers: {
          "content-type": "application/json"
        },
        body: JSON.stringify(singupDetails)
      });
      const res = await req.json();

      if (res !== null && res.status === "success") {
        setSignupMsg({ err: false, msg: res.message + ". Please Login now!" })
      }
      else {
        setSignupMsg({ err: true, msg: "Something went wrong. Please try again later" });
      }

    } catch (err) {
      console.log(err)
      setSignupMsg({ err: true, msg: "Something went wrong. Please try again later" });
    } finally {
      setSignupDetails({ email: '', password: '', name: '' })
    }

    setTimeout(() => {
      setSignupMsg({ err: false, msg: '' });
    }, 5000)
  }

  useEffect(() => {
    
    if (user) {
      navigate("/")
    }
  }, [])

  return (
    <>

      <Header />
      <main className="min-h-screen my-20">
        {signupMsg.msg && <div className={` text-center text-lg mb-4 ${signupMsg.err ? 'text-red-500' : 'text-green-500'} `}>{signupMsg.msg}</div>}
        <div className="form-container rounded-2xl shadow-lg  w-1/4 mx-auto py-5">
          <form onSubmit={handleSignup} action="" className=" mt-4 p-5">
            <h1 className="text-center text-xl font-bold">Welcome Back</h1>
            <p className="text-center tex-sm text-gray-600 mb-8">Sign up to manage your bookings and discover upcoming events near you.</p>
            <input required value={singupDetails.email} onChange={(e) => validateEmail(e)} type="email" placeholder="Enter your email" className="w-full border-2 border-black rounded-lg mb-4 py-2 px-3" />
            {validationErr.emailMsg && <p className='text-red-500 mb-2'>{validationErr.emailMsg}</p>}
            <input required value={singupDetails.name} onChange={(e) => validateName(e)} type="text" placeholder="Enter your name" className="w-full border-2 border-black rounded-lg mb-4 py-2 px-3" />
            {validationErr.nameMsg && <p className='text-red-500 mb-2'>{validationErr.nameMsg}</p>}
            <input required value={singupDetails.password} onChange={(e) => validatePassword(e)} type="password" placeholder="Enter your password" className="w-full border-2 border-black rounded-lg mb-4 py-2 px-3" />
            {validationErr.passMsg && <p className='text-red-500 mb-2'>{validationErr.passMsg}</p>}
            <button className="cursor-pointer bg-gradient-to-r from-blue-400 to-pink-400 text-white py-2 px-4 w-full rounded-lg font-bold hover:text-black">Sign Up</button>
          </form>
          <p className="text-sm mt-4 text-gray-600 text-center">
            Already have an account? <a className="text-blue-400 font-semibold hover:underline" href="/login">Log In</a>
          </p>
        </div>
      </main>


      <Footer />
    </>
  )
}

export default Signup
