import React, { useContext, useEffect, useState } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { useNavigate } from 'react-router-dom';
import getDate from '../util/DateTime';
import BASE_URL from '../util/Url';
import { AuthContext } from '../Auth/AuthContext';
import Spinner from '../Components/Spinner';

const EventList = () => {
    const [events, setEvents] = useState([]);
    const navigate = useNavigate();
   const [currentPage, setCurrentPage] = useState(0);
   const [totalPages, setTotalPages] = useState(0);
   const [loading, setLoading] = useState(true);
   
    const {user} = useContext(AuthContext);
   console.log(import.meta.env);

    const handleBookButton =  (id)=>{
        if(user){
            navigate("/edetails",  {state: id});
        }else{
             navigate("/login");
        }
    }

    const fetchEvents = async (pageNumber = 0)=>{
        setLoading(true);
        try{
            const res = await fetch(`${BASE_URL}/user/event?currentPage=${pageNumber}&pageSize=6`,
                 {method: "GET",
                     headers:{"content-type":"application/json"}
                    });
            const result = await res.json();
            // console.log(result);
            if(result != null && result.content){
                setEvents(result.content);
                setCurrentPage(result.page.number);
                setTotalPages(result.page.totalPages);
            }
        }catch(err){
            console.log("Error: "+err);
        }finally{
            setLoading(false)
        }
    }



    useEffect(()=>{
         fetchEvents(currentPage);
    }, []);

    

  return (
    <>
    <Header/>
    
    {loading?<Spinner/>:<main className="min-h-screen my-20">
        <h1 className='text-center text-3xl font-bold my-4'>Events</h1>
        <div className="card-container grid grid-cols-2 md:grid-cols-3 mx-auto max-w-6xl gap-5 ">
            {events && events.length > 0 && events.map((item, key)=><div key={key} className="card shadow-2xl px-4 py-5 rounded-lg">
                <div className="img h-60">
                    <img className='w-full h-full rounded-sm' src={item.imageUrl?item.imageUrl:'https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2'} alt="img" />
                </div>
                <div className="title font-bold text-2xl mt-2">{item.title}</div>
                <div className="description text-bas-1 my-5">
                    <p>{item.description}</p>
                </div>
                <div className='mt-2 text-sm font-semibold'>
                    {/* <p>Aug 23, 2025 | 08:30 PM</p> */}
                    <p>{getDate(item.date, item.time)}</p>
                </div>
                <div className="location mt-2 text-xl font-semibold">
                    <p>{item.location}</p>
                </div>
                <div className="action mt-2">
                    <button onClick={()=>handleBookButton(item.id)} className='font-semibold text-lg px-4 py-1 bg-blue-400 rounded cursor-pointer'>Book Now</button>
                </div>
            </div>) }

        </div>

        <div className='flex  justify-between max-w-6xl mx-auto mt-10 px-2'>
               <button onClick={()=>fetchEvents(currentPage-1)} disabled={currentPage === 0} className='text-lg font-bold px-3 py-1 bg-green-500 rounded hover:bg-green-600 cursor-pointer disabled:bg-gray-200'>Prev</button>
               <button onClick={()=>fetchEvents(currentPage+1)} disabled={currentPage+1 ===totalPages} className={`text-lg font-bold px-3 py-1 bg-green-500 rounded hover:bg-green-600 cursor-pointer disabled:bg-gray-200`}>Next</button>
            </div>
    </main>}


    <Footer/>    
    </>
  )
}

export default EventList
