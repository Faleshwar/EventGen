import React, { useEffect, useState } from 'react'
import BASE_URL from '../util/Url';
import Spinner from '../Components/Spinner';

const UserDetailsForm = ({ initialDetails }) => {



    const [userDetails, setUserDetails] = useState({
        phone: '',
        gender: '',
        address: ''
    });

    const [currentId, setCurrentId] = useState(0);

    const [loading, setLoading] = useState(true);
    const [validationErr, setValidationErr] = useState({ error: false, msg: '' });
    const [addUserDetailsMsg, setAddUserDetailsMsg] = useState({ error: false, msg: '' });





    const [userDetailsErr, setUserDetailsErr] = useState({
        phone: '',
        gender: '',
        address: ''
    });

    function validatePhoneInternational(phone) {
        const regex = /^\+?[1-9]\d{1,14}$/;
        // E.164 format (max 15 digits, optional +)
        return regex.test(phone);
    }

    const sendData = async (e) => {
        e.preventDefault();
        for (const err in userDetailsErr) {
            if (userDetailsErr[err] !== '' || userDetails[err] === '') {
                setValidationErr({ error: true, msg: "Please provide valid data" })
                setTimeout(() => { setValidationErr({ error: false, msg: '' }) }, 3000)
                return null;
            }
        }
        setLoading(true);
        try {
            const req = await fetch(`${BASE_URL}/user/details`, {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${localStorage.getItem('token')}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(userDetails)
            });

            const res = await req.json();
            if (res !== null && res.status === "success") {
               
                setAddUserDetailsMsg({ error: false, msg: res.msg });
            } else if(res !== null && res.status === "failed"){
                
                setAddUserDetailsMsg({ error: true, msg: res.message });
                
            }
            else {
                
                setAddUserDetailsMsg({ error: true, msg: "Something went wrong. Please try again later" });
            }
        } catch (err) {
           
            setAddUserDetailsMsg({ error: true, msg: "Something went wrong. Please try again later" });
        }finally{
            setLoading(false)
        }


        setUserDetails({
            phone: '',
            gender: '',
            address: ''
        })

        setTimeout(() => {
            setAddUserDetailsMsg({ error: false, msg: '' });
        }, 5000);


    }

     const updateData = async (e) => {
        e.preventDefault();

        for (const err in userDetailsErr) {
            if (userDetailsErr[err] !== '' || userDetails[err] === '') {
                setValidationErr({ error: true, msg: "Please provide valid data" })
                setTimeout(() => { setValidationErr({ error: false, msg: '' }) }, 3000)
                return null;
            }
        }

        setLoading(true);

        try {
            const req = await fetch(`${BASE_URL}/user/details/${currentId}`, {
                method: "PUT",
                headers: {
                    "Authorization": `Bearer ${localStorage.getItem('token')}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(userDetails)
            });

            const res = await req.json();
            // console.log(res);
            if (res !== null) {
                setAddUserDetailsMsg({ error: false, msg: res.msg });
            } else {
                setAddUserDetailsMsg({ error: true, msg: "Something went wrong. Please try again later" });
            }
        } catch (err) {
            console.log(err);
            setAddUserDetailsMsg({ error: true, msg: "Something went wrong. Please try again later" });
        }finally{
            setLoading(false)
        }

        setTimeout(() => {
            setAddUserDetailsMsg({ error: false, msg: '' });
        }, 5000);
    }

    const handlePhoneNum = (e) => {
        const data = e.target.value;
        setUserDetails({ ...userDetails, phone: data });
        if (!data) {
            setUserDetailsErr({ ...userDetailsErr, phone: "Phone number is required" })
            return false;
        }
        else if (!validatePhoneInternational(data)) {
            setUserDetailsErr({ ...userDetailsErr, phone: "Please provide valid phone number" })
            return false;
        }
        setUserDetailsErr({ ...userDetailsErr, phone: "" })
        return true;
    }

    const handleGender = (e) => {
        const data = e.target.value;
        setUserDetails({ ...userDetails, gender: data })
        if (!data) {
            setUserDetailsErr({ ...userDetailsErr, gender: "Gender is required" })
            return false;
        }
        setUserDetailsErr({ ...userDetailsErr, gender: "" })
        return true;
    }

    const handleAddress = (e) => {
        const data = e.target.value;
        setUserDetails({ ...userDetails, address: data })
        if (!data) {
            setUserDetailsErr({ ...userDetailsErr, address: "Address is required" })
            return false;
        }
        else if (data.lenght < 4) {
            setUserDetailsErr({ ...userDetailsErr, address: "Address must be atleast 4 characters" })
            return false;
        }
        setUserDetailsErr({ ...userDetailsErr, address: "" })
        return true;
    }

    useEffect(() => {
        if (initialDetails) {
            setUserDetails({
                phone: initialDetails.phone || '',
                gender: initialDetails.gender || '',
                address: initialDetails.address || ''
            })
            setCurrentId(initialDetails.id)
        }
        setLoading(false);

    }, [initialDetails]);

   
   
    


    return (
        <>
            {loading?<Spinner/>:<div className='flex flex-col gap-y-5 justify-center items-center-safe min-h-screen'>
                {addUserDetailsMsg.msg && <div className={`text-center text-xl mt-5 font-bold ${addUserDetailsMsg.error ? 'text-red-500' : 'text-green-500'}`}>{addUserDetailsMsg.msg}</div>}
                <h1 className='text-center text-2xl font-bold'>{initialDetails?'Edit Details':'Add Details'}</h1>
                {validationErr.msg && <div className={`text-center text-xl mt-5 font-bold ${validationErr.error ? 'text-red-500' : 'text-green-500'}`}>{validationErr.msg}</div>}
                <form onSubmit={initialDetails?updateData:sendData} className='flex flex-col gap-4 w-1/2' action="">
                    <label className='font-semibold' htmlFor="phone">Enter Phone Number</label>
                    <input onChange={(e) => handlePhoneNum(e)} value={userDetails.phone} id='phone' className='border border-gray-600 rounded px-2 py-1' type="text" />
                    {userDetailsErr.phone && <p className='text-red-500'>{userDetailsErr.phone}</p>}
                    <label className='font-semibold' htmlFor="gender">Enter Gender</label>
                    <select onChange={(e) => handleGender(e)} value={userDetails.gender} className='border border-gray-600 rounded px-2 py-1' name="gender" id="gender">
                        <option value="">Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                    </select>
                    {userDetailsErr.gender && <p className='text-red-500'>{userDetailsErr.gender}</p>}

                    <label className='font-semibold' htmlFor="address">Enter Address</label>
                    <textarea onChange={(e) => handleAddress(e)} value={userDetails.address} id='address' className='border border-gray-600 rounded px-2 py-1'></textarea>
                    {userDetailsErr.address && <p className='text-red-500'>{userDetailsErr.address}</p>}

                    <button className='w-full bg-green-500 py-2 px-1 rounded text-lg font-semibold mb-10 hover:bg-green-600 cursor-pointer' type="submit">{initialDetails?"Edit Details":'Add Details'}</button>
                </form>
            </div>}
        </>
    )
}

export default UserDetailsForm
