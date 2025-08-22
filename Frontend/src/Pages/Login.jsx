import { useContext, useEffect, useState } from "react"
import Footer from "../Components/Footer"
import Header from "../Components/Header"
import { useNavigate } from "react-router-dom";
import BASE_URL from "../util/Url";
import { AuthContext } from "../Auth/AuthContext";


const Login = () => {

  const [emailDetails, setEmailDetails] = useState({ email: '', password: '' });
  const [validationErr, setValidationErr] = useState({ err: false, emailMsg: '', passMsg: '' });
  const [error, setError] = useState("");
  const naviagate = useNavigate();
  const { login } = useContext(AuthContext);
  const { user } = useContext(AuthContext);






  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const url = `${BASE_URL}/auth/login`;
      let res = await fetch(url, {
        method: "POST", body: JSON.stringify({
          "username": emailDetails.email,
          "password": emailDetails.password

        }), headers: {
          "content-type": "application/json"
        }
      });

      let resultJson = await res.json();
      // console.log(resultJson);
      if (resultJson !== null && resultJson.status === "failed") {
        setError(resultJson.message);

      }
      if (resultJson !== null && resultJson.status === "success") {
        login(resultJson.token);

        naviagate("/");

      }
    } catch (err) {

      console.error("Login failed:", err);
      setError("An error occurred while logging in. Please try again.");

    } finally {
      setEmailDetails({ email: '', password: '' });
    }

    setTimeout(() => {
      setError("");
    }, 3000);

  }

  function validateEmail(e) {
    const val = e.target.value;
    setEmailDetails({ ...emailDetails, email: val })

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
    setEmailDetails({ ...emailDetails, password: val })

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


  useEffect(() => {
    if (user) {
      naviagate("/");
    }
  }, [])


  return (
    <>
      <Header />
      <main className="min-h-screen my-20">
        {error && <div className="text-red-500 text-center text-lg my-4">{error}</div>}
        <div className="form-container rounded-2xl shadow-lg  w-1/4 mx-auto py-5">

          <form onSubmit={handleLogin} action="" className=" mt-4 p-5">

            <h1 className="text-center text-xl font-bold">Welcome Back</h1>
            <p className="text-center tex-sm text-gray-600 mb-8">Log in to manage your bookings and discover upcoming events near you.</p>
            <input value={emailDetails.email} onChange={(e) => validateEmail(e)} id="email" type="email" placeholder="Enter your email" className="w-full border-2 border-black rounded-lg mb-4 py-2 px-3" />
            {validationErr.emailMsg && <p className='text-red-500 mb-2'>{validationErr.emailMsg}</p>}
            <input value={emailDetails.password} onChange={(e) => validatePassword(e)} id="password" type="password" placeholder="Enter your password" className="w-full border-2 border-black rounded-lg mb-4 py-2 px-3" />
            {validationErr.passMsg && <p className='text-red-500 mb-2'>{validationErr.passMsg}</p>}
            <button className="bg-gradient-to-r from-blue-400 to-pink-400 text-white py-2 px-4 w-full rounded-lg font-bold hover:text-black cursor-pointer">Login</button>
          </form>
          <p className="text-sm mt-4 text-gray-600 text-center">
            Don't have an account? <a className="text-blue-400 font-semibold hover:underline cursor-pointer" href="/signup">Sign Up</a>
          </p>
        </div>
      </main>


      <Footer />

    </>
  )
}

export default Login
