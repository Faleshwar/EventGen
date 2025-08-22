import React, { useEffect, useState } from 'react'
import BASE_URL from '../../util/Url'
import Header from '../../Components/Header';
import Footer from '../../Components/Footer';
import { useLocation } from 'react-router-dom';
import EventForm from './EventForm';


const EditEvent = () => {
  
  const [currentEvent, setCurrentEvent] = useState(null);
  const location = useLocation();
  const id = location.state?.id;



  


  const getEvent = async (id) => {
    try {
      const req = await fetch(`${BASE_URL}/organizer/event/${id}`,
        { method: "GET", headers: { "Authorization": `Bearer ${localStorage.getItem('token')}`, 'Content-Type': 'application/json' } });

      if (req.ok) {
        const res = await req.json();
        if (res !== null) {
          setCurrentEvent(res);
         
        } else {
          setError("Something went wrong. Please try again later")
        }
      } else {
        setError("Something went wrong. Please try again later")
      }
    } catch (err) {
      console.log(err);
      setError("Something went wrong. Please try again later")
    }

   
  }

  useEffect(() => {
    getEvent(id);

  }, [])

  return (
    <>
      <Header />
      <EventForm initialValues={currentEvent} />
      <Footer />
    </>
  )
}

export default EditEvent
