import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { useLocation } from 'react-router-dom'
import getDate from '../util/DateTime'
import BASE_URL from '../util/Url'
import Spinner from '../Components/Spinner'

const EventDetails = () => {
  const location = useLocation();
  const id = location.state;
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  const [ticket, setTicket] = useState("");
  const [error, setError] = useState("");
  const [bookingMsg, setBookingMsg] = useState("");
  const [bookingError, setBookingError] = useState("");



  const handleTicketNumbers = (e) => {
    const input = e.target.value;

    // Allow only digits
    if (/^\d*$/.test(input)) {
      setTicket(input);

      if (input === "" || Number(input) < 1 || Number(input) > 10) {
        setError("Please write a number between 1 to 10");
      } else {
        setError("");
      }
    }
  }

  const handleBookEvent = async (id) => {
    if (!error) {
      const token = localStorage.getItem("token");
      
      try {
        const req = await fetch(`${BASE_URL}/user/booking/${id}`, {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            tickets: ticket
          })
        });

        const res = await req.json();
        // console.log(res)
        if (res !== null && res.status === "success") {
          setBookingMsg(res.message);
          setEvent({...event, availableSeats: event.availableSeats-ticket});
        } else {
          setBookingError(res.message);
        }


      } catch (err) {
        console.log(err);
        setBookingError("Something went wrong. Please try again later")
      }

      setTimeout(() => {
        setBookingError("");
        setBookingMsg("");
      }, 5000);
    }
  }

  useEffect(() => {
    const token = localStorage.getItem("token");
    const getDetails = async (id) => {
      setLoading(true)
      try {
        const req = await fetch(`${BASE_URL}/user/event/${id}`, { headers: { "Authorization": `Bearer ${token}` } });
        const event = await req.json();
        if(event !== null){
          setEvent(event);
        }
      } catch (err) {
        console.log(err);
      }finally{
        setLoading(false);
      }
    }

    getDetails(id);
  }, [])

  return (

    <>
      <Header />
      {loading? <Spinner/>: <main className='min-h-screen flex justify-center items-center'>
      { event && <div className="container w-[50%] mt-8">
          {bookingMsg && <h1 className={`text-3xl text-center font-bold text-green-500  my-10`}>{bookingMsg}</h1>}
          {bookingError && <h1 className={`text-3xl text-center font-bold text-red-500  my-10`}>{bookingError}</h1>}
          <div className="img-container w-full h-[30%] mb-8">
            <img className='object-cover w-full h-full rounded-2xl' src={event.imageUrl?event.imageUrl:"https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2"} alt="" />
          </div>
          <div className="contents">
            <h1 className='text-2xl font-bold'>{event.title}</h1>
            <p className='text-xl text-gray-600'>{event.description}</p>
            <p className='text-sm text-gray-600 font-semibold mt-4'>{getDate(event.date, event.time)}</p>
            <p className='text-lg text-gray-600 font-semibold mt-2'>{event.location}</p>
            <p className='text-lg font-bold bg-green-500 w-25 text-center mt-2 text-white rounded-lg'>{event.price} INR</p>
            <p className='text-sm mt-2 text-gray-600 font-semibold'>Available Seats: {event.availableSeats}</p>
            <p className='text-sm mt-2 text-gray-600 font-semibold'>Organized By: {event.organizer.name}</p>
            <div className="action mt-4 mb-4 text-center">
              <script src="https://cdn.jsdelivr.net/npm/@tailwindplus/elements@1" type="module"></script>
              <button command="show-modal" commandfor="dialog" className='bg-blue-400 text-white text-center rounded-sm px-4 py-1 text-lg cursor-pointer font-bold hover:scale-105'>Book Now</button>

              {/* Dialog */}


              <el-dialog>
                <dialog id="dialog" aria-labelledby="dialog-title" className="fixed inset-0 size-auto max-h-none max-w-none overflow-y-auto bg-transparent backdrop:bg-transparent">
                  <el-dialog-backdrop className="fixed inset-0 bg-gray-500/75 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"></el-dialog-backdrop>

                  <div tabIndex="0" className="flex min-h-full items-end justify-center p-4 text-center focus:outline-none sm:items-center sm:p-0">
                    <el-dialog-panel className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg data-closed:sm:translate-y-0 data-closed:sm:scale-95">
                      <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4 w-[42rem]">
                        <div className="sm:flex sm:items-start">
                          {/* <div className="mx-auto flex size-12 shrink-0 items-center justify-center rounded-full bg-red-100 sm:mx-0 sm:size-10">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-slot="icon" aria-hidden="true" className="size-6 text-red-600">
                <path d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div> */}
                          <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                            <h3 id="dialog-title" className="text-base font-semibold text-gray-900">Enter Tickets</h3>
                            <div className="mt-2">
                              <p className="text-sm text-gray-500">Write how many tickets want to book?</p>
                              <div>
                                <input className="bg-gray-200 mt-2 text-black rounded py-[2px] px-2" value={ticket} onChange={handleTicketNumbers} type="text" pattern='\d*' title='only numbers allowed' step="1" />
                              </div>
                              {error && <div className='mt-1 ml-1 text-[14px] text-red-400'>{error}</div>}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                        <button disabled={error.length > 0} onClick={() => handleBookEvent(event.id)} type="button" command="close" commandfor="dialog" className={`inline-flex w-full justify-center rounded-md  px-3 py-2 text-sm font-semibold shadow-xs  sm:ml-3 sm:w-auto ${error.length > 0 ? "bg-gray-300 text-white cursor-not-allowed" : "bg-green-600 text-white hover:bg-green-500 cursor-pointer"}`}>Proceed to Book</button>
                        <button type="button" command="close" commandfor="dialog" className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-xs inset-ring inset-ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto">Cancel</button>
                      </div>
                    </el-dialog-panel>
                  </div>
                </dialog>
              </el-dialog>


            </div>
          </div>
        </div>}
      </main>}
      <Footer />
    </>
  )
}

export default EventDetails
