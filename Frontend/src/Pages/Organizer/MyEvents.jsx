import React, { useEffect, useState } from 'react'
import Header from '../../Components/Header'
import Footer from '../../Components/Footer'
import BASE_URL from '../../util/Url';
import getDate from '../../util/DateTime';
import { Link } from 'react-router-dom';
import CustomDailog from '../../Components/CustomDailog';
import Spinner from '../../Components/Spinner';

const MyEvents = () => {
    const [events, setEvents] = useState([]);
    const [selectedId, setSelectedId] = useState(0);
    const [show, setShow] = useState(false);
    const [deleteMsg, setDeleteMsg] = useState({ error: false, msg: '' });
    const [loading, setLoading] = useState(true);
  
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const handleDelete = (id, title) => {
        setSelectedId(id);
        setShow(true);
    }


    //dailog

    const dailogData = {
        cancelText:"Cancel",
        actionText:"Proceed to Delete",
        content:"Are sure want to delete this event"
    }

    const cancleDelete = () => {
        setShow(false);
    }

    const deleteBtn = async () => {
        setShow(false);
        setLoading(true);
        // delete event
        try {
            const req = await fetch(`${BASE_URL}/organizer/event/${selectedId}`,
                {
                    method: "DELETE",
                    headers: {
                        "Authorization": `Bearer ${localStorage.getItem('token')}`,
                        "Content-Type": "application/json"
                    },
                }
            );

            const res = await req.json();
            if (res !== null && res.status === "success") {
                setDeleteMsg({ error: false, msg: res.message });
                setEvents(events.filter(event=>event.id !==selectedId));
            } else {
                setDeleteMsg({ error: true, msg: "Something went wrong. Please try again later" })
            }

        } catch (err) {
            setDeleteMsg({ error: true, msg: "Something went wrong. Please try again later" })
        }finally{
            setLoading(false)
        }

        setTimeout(() => {
            setDeleteMsg({ error: false, msg: '' })
        }, 5000)
    }

    const fetchMyEvents = async (pageNumber=0)=>{
        setLoading(true);
       try {
                const req = await fetch(`${BASE_URL}/organizer/event?currentPage=${pageNumber}&pageSize=5`,
                    {
                        method: "GET",
                        headers: {
                            "Content-Type": "application/json",
                            "Authorization": `Bearer ${localStorage.getItem("token")}`
                        }
                    }
                );
                const res = await req.json();
                if (req.ok) {
                    if (res !== null) {
                        setEvents(res.content);
                        setCurrentPage(res.page.number);
                        setTotalPages(res.page.totalPages);
                    }
                }

            } catch (err) {
                console.log(err)
            }finally{
                setLoading(false);
            }
    }

    // console.log(events)
    useEffect(() => {
         fetchMyEvents();
    }, [1])
   

   

      
    return (
        <>
            <Header />
            {loading?<Spinner/>:<main className="min-h-screen my-20">
                <h1 className='text-center text-3xl font-bold my-4'>My Events</h1>
                {deleteMsg.msg && <div className={`text-center text-2xl mt-10 mb-5 font-bold ${deleteMsg.error ? 'text-red-500' : 'text-green-500'}`}>{deleteMsg.msg}</div>}
                <div className="card-container grid grid-cols-2 md:grid-cols-3 mx-auto max-w-6xl gap-5 ">
                    {events.length > 0 && events.map((item, key) => <div key={key} id={item.id} className="card shadow-2xl px-4 py-5 rounded-lg">
                        <div className="img  h-60">
                            <img className='w-full h-full rounded-sm' src={item.imageUrl?item.imageUrl:'https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2'} alt="img" />
                        </div>
                        <div className="title font-bold text-2xl mt-2">{item.title}</div>
                        <div className="description text-bas-1 h-15">
                            <p>{item.description}</p>
                        </div>
                        <div className='mt-3 text-sm font-semibold'>
                            {/* <p>Aug 23, 2025 | 08:30 PM</p> */}
                            <p>{getDate(item.date, item.time)}</p>
                        </div>
                        <div className="location mt-2 text-xl font-semibold">
                            <p>{item.location}</p>
                        </div>
                         <div className="location mt-2 text-xl font-semibold">
                            <p>Price: {item.price}</p>
                        </div>
                        <div className="action mt-2 flex gap-2">
                            <Link to={'/edit-event'} state={{ id: item.id }} className='font-semibold text-lg px-4 py-1 bg-amber-500 rounded cursor-pointer text-white hover:bg-amber-600'>Edit</Link>
                            {/* <Link to={'/'} className='font-semibold text-lg px-4 py-1 bg-green-500 rounded cursor-pointer text-white hover:bg-green-600'>View</Link> */}
                            <button onClick={() => handleDelete(item.id, item.title)} className='font-semibold text-lg px-4 py-1 bg-red-500 rounded cursor-pointer text-white hover:bg-red-600'>Delete</button>
                        </div>
                    </div>)}

                </div>
                 <div className='flex  justify-between max-w-6xl mx-auto mt-10 px-2'>
               <button onClick={()=>fetchMyEvents(currentPage-1)} disabled={currentPage === 0} className='text-lg font-bold px-3 py-1 bg-green-500 rounded hover:bg-green-600 cursor-pointer disabled:bg-gray-200'>Prev</button>
               <button onClick={()=>fetchMyEvents(currentPage+1)} disabled={currentPage+1 ===totalPages} className={`text-lg font-bold px-3 py-1 bg-green-500 rounded hover:bg-green-600 cursor-pointer disabled:bg-gray-200`}>Next</button>
            </div>
            </main>}
            <CustomDailog dailogData={dailogData} show={show} onCancel={cancleDelete} onDelete={deleteBtn} />
            <Footer />
        </>
    )
}

export default MyEvents
