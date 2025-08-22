import React, { useEffect, useState } from 'react'
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import getDate from '../util/DateTime';
import BASE_URL from '../util/Url';
import CustomDailog from '../Components/CustomDailog';
import Spinner from '../Components/Spinner';

const BookedEvents = () => {


  const [bookings, setBookings] = useState([]);
  const [bookingMsg, setBookingMsg] = useState("");
  const [bookingError, setBookingError] = useState("");
  const [show, setShowDialog] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [loading, setLoading] = useState(true);

  
  const token = localStorage.getItem("token");

  const handleCancelBooking = async (id) => {
    

    setLoading(true);
    try {
      const req = await fetch(`${BASE_URL}/user/booking/${id}`,
        {
          method: "DELETE",
          headers: {
            "Authorization": `Bearer ${token}`,
            "content-type": "application/json"
          }
        }
      );

      const res = await req.json();
      if (res !== null && res.status === "success") {
        setBookingMsg(res.message);
        setBookings(bookings.filter(booking=>booking.id!==id));
      } else {
        setBookingError(res.message);
      }

    } catch (err) {
      console.log(err);
      setBookingError("Something went wrong. Please try again later")
    }finally{
      setLoading(false);
    }

    setTimeout(() => {
      setBookingMsg("");
      setBookingError("");
    }, 5000);
  }


  const dailogData = {
    cancelText:"No",
    actionText:"Yes",
    content:"Are you sure want to cancel this event"
  }
  

  const showDailog = (id) => {
    setShowDialog(true);
    setDeleteId(id);
  }

  // Dailog onDelete and onCancel
  const onDelete = () => {
    handleCancelBooking(deleteId);
    setShowDialog(false);
  }

  const onCancel = () => {
    setShowDialog(false);
  }

  useEffect(() => {

    const getBookings = async () => {
      setLoading(true);
      try {
        const req = await fetch(BASE_URL + "/user/booking", { headers: { "Authorization": `Bearer ${token}` } });
        const result = await req.json();
        if(result !== null){
          setBookings(result);
        }

      } catch (err) {
        console.log(err);
      }finally{
        setLoading(false);
      }
    }

    getBookings();
  }, [])

  return (
    <><Header />
      {loading?<Spinner/>:<main className='min-h-screen'>
        <h1 className='text-center text-3xl font-bold my-4'>My Bookings</h1>
        {bookingMsg && <h1 className={`text-3xl text-center font-bold text-green-500  my-10`}>{bookingMsg}</h1>}
        {bookingError && <h1 className={`text-3xl text-center font-bold text-red-500  my-10`}>{bookingError}</h1>}
        <div className="card-container grid grid-cols-2 md:grid-cols-3 mx-auto max-w-6xl gap-5 my-10">
          {bookings && bookings.map((itemBooking) => <div key={itemBooking.id} id={itemBooking.id} className="card shadow-2xl px-4 py-5 rounded-lg justify-self-center w-fit self-center">
            <div className="img">
              <img className='w-full h-full rounded-sm' src={itemBooking.event.imageUrl?itemBooking.event.imageUrl:"https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2"} alt="img" />
            </div>
            <div className="title font-bold text-2xl mt-2">{itemBooking.event.title}</div>
            <div className="description text-bas-1 h-10">
              <p>{itemBooking.event.description}</p>
            </div>
            <div className='mt-2 text-sm font-semibold'>
              {/* <p>Aug 23, 2025 | 08:30 PM</p> */}
              <p>{getDate(itemBooking.event.date, itemBooking.event.time)}</p>
            </div>
            <div className="location mt-2 text-xl font-semibold">
              <p>{itemBooking.event.location}</p>
            </div>
            <div>
              <p>Total Booked Tickets: {itemBooking.tickets}</p>
            </div>
            <div className='flex justify-between items-center gap-2 mt-4'>
              <div className=' text-sm font-semibold px-2 py-1 bg-amber-500 text-white rounded w-1/4 h-7 text-center'>
                <span className='text-center'>{itemBooking.status.toString()}</span>
              </div>
              <div className=''>
                <button onClick={()=>showDailog(itemBooking.id)} command="show-modal" commandfor="dialog" className='bg-red-500 text-white text-lg font-bold px-2 py-1 rounded-lg hover:scale-105 cursor-pointer'>Cancel</button>
                {/* Dailog */}
                
                
              </div>
            </div>

          </div>)}

        </div>
        <CustomDailog dailogData={dailogData} show={show} onCancel={onCancel} onDelete={onDelete} />
      </main>
      }
      <Footer />
    </>

  )
}

export default BookedEvents
