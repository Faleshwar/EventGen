import React, { useEffect, useState } from 'react'
import BASE_URL from '../util/Url';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import { useLocation } from 'react-router-dom';
import UserDetailsForm from './UserDetailsForm';
import Spinner from '../Components/Spinner';

const UserDetailsEdit = () => {

    const [userDetails, setUserDetails] = useState({
        phone: '',
        gender: '',
        address: ''
    });



    const [validationErr, setValidationErr] = useState({ error: false, msg: '' });
    const [addUserDetailsMsg, setAddUserDetailsMsg] = useState({ error: false, msg: '' });

    const location = useLocation();
    const id = location.state.id;
    const [loading, setLoading] = useState(true);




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

    // Fetch user details
    const fetchDetails = async (id)=>{
        setLoading(true);
        try {
            const req = await fetch(`${BASE_URL}/user/details/${id}`, {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${localStorage.getItem('token')}`,
                    "Content-Type": "application/json"
                },
                
            });

            const res = await req.json();
            // console.log(res);
            if (res !== null) {
                setAddUserDetailsMsg({ error: false, msg: res.msg });
                setUserDetails(res);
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
        }, 3000);
    }

    


    useEffect(()=>{
        if(id){
             fetchDetails(id);
        }else{
            setLoading(false);
        }
       
    },[])

    
    

    return (
        <>
            <Header />
            {loading?<Spinner/>:<UserDetailsForm initialDetails={userDetails}/>}
            <Footer />
        </>

    )
}

export default UserDetailsEdit
