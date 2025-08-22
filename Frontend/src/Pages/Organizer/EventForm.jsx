import React, { use, useContext, useEffect, useState } from 'react'
import BASE_URL from '../../util/Url'
import Spinner from '../../Components/Spinner';


const EventForm = ({ initialValues, onSubmit }) => {


  const [Event, setEvent] = useState({
    title:  "",
    description: "",
    location: "",
    date: "",
    time: "",
    totalSeats: "",
    price:  ""
  });

  const [loading, setLoading] = useState(true);

  const [currentId, setCurrentId] = useState(null);
  const [image, setImage] = useState({ img: null, imgErr: '' });

  const [errEvent, setErrEvent] = useState({
    title: "",
    description: "",
    location: "",
    date: "",
    time: "",
    totalSeats: "",
    price: ""
  });
  const [validationErr, setValidationErr] = useState({ error: false, msg: '' });
  const [addEventMsg, setAddEventMsg] = useState({ error: false, msg: '' });

  // validations

  function validateTitle(e) {
    const val = e.target.value;
    setEvent({ ...Event, title: val });
    if (!val) {
      setErrEvent({ ...errEvent, title: "Title is required" });
      return false;
    } else if (val.length < 4) {
      setErrEvent({ ...errEvent, title: "Title must be 4 characters" });
      return false;
    }
    setErrEvent({ ...errEvent, title: '' });
    return true;
  }

  function validateDesc(e) {
    const val = e.target.value;
    setEvent({ ...Event, description: val });
    if (!val) {
      setErrEvent({ ...errEvent, description: "Description is required" });
      return false;
    } else if (val.length < 4) {
      setErrEvent({ ...errEvent, description: "Description must be 4 characters" });
      return false;
    }
    setErrEvent({ ...errEvent, description: '' });
    return true;
  }

  function isValidTime(timeString) {
    const regex = /^([01]\d|2[0-3]):([0-5]\d)(:[0-5]\d)?$/;
    return regex.test(timeString);
  }

  function isValidDate(dateString) {
    const d = new Date(dateString);
    return !isNaN(d.getTime());
  }

  function isDateFuture(dateString) {
    const d = new Date(dateString);
    d.setHours(0, 0, 0, 0);
    const currentDate = Date.now();
    return d > currentDate;
  }

  function isDateTimeFuture(dateTimeString) {
    const d = new Date(dateTimeString);
    const currentDate = Date.now();
    return d > currentDate;
  }



  function validateDate(e) {
    const val = e.target.value;
    setEvent({ ...Event, date: val });
    if (!val) {
      setErrEvent({ ...errEvent, date: "Date is required" });
      return false;
    } else if (!isValidDate(val)) {
      setErrEvent({ ...errEvent, date: "Please provide valid date" });
      return false;
    }
    else if (!isDateFuture(val)) {
      setErrEvent({ ...errEvent, date: "Date should be in future" });
      return false;
    }
    setErrEvent({ ...errEvent, date: '' });
    return true;
  }

  function validateTime(e) {
    const val = e.target.value;
    setEvent({ ...Event, time: val });
    if (!val) {
      setErrEvent({ ...errEvent, time: "Time is required" });
      return false;
    } else if (!isValidTime(val)) {
      setErrEvent({ ...errEvent, time: "Please provide valid time" });
      return false;
    }
    else if (!isDateTimeFuture(Event.date + ":" + val)) {
      setErrEvent({ ...errEvent, time: "Date and time must be in future" });
      return false;
    }
    setErrEvent({ ...errEvent, time: '' });
    return true;
  }

  function validateLocation(e) {
    const val = e.target.value;
    setEvent({ ...Event, location: val });
    if (!val) {
      setErrEvent({ ...errEvent, location: "Location is required" });
      return false;
    } else if (val.length < 4) {
      setErrEvent({ ...errEvent, location: "Location must be 4 characters" });
      return false;
    }
    setErrEvent({ ...errEvent, location: '' });
    return true;
  }

  function validateSeats(e) {
    const val = e.target.value;
    setEvent({ ...Event, totalSeats: val });
    if (!val) {
      setErrEvent({ ...errEvent, totalSeats: "Total seats is required" });
      return false;
    } else if (!(/^\d+$/.test(val))) {
      setErrEvent({ ...errEvent, totalSeats: "Please provide valid number" });
      return false;
    }
    else if (Number(val) < 0) {
      setErrEvent({ ...errEvent, totalSeats: "Total seats cannot be nagative" });
      return false;
    } else if (Number(val) > 5000) {
      setErrEvent({ ...errEvent, totalSeats: "Total seats cannot be greater than 10000" });
      return false;
    }
    setErrEvent({ ...errEvent, totalSeats: '' });
    return true;
  }

  function validatePrice(e) {
    const val = e.target.value;
    setEvent({ ...Event, price: val });
    if (!val) {
      setErrEvent({ ...errEvent, price: "Price is required" });
      return false;
    } else if (!(/^\d+$/.test(val))) {
      setErrEvent({ ...errEvent, price: "Please provide valid number" });
      return false;
    }
    else if (Number(val) < 0) {
      setErrEvent({ ...errEvent, price: "Price cannot be nagative" });
      return false;
    } else if (Number(val) > 5000) {
      setErrEvent({ ...errEvent, price: "Price cannot be greater than 5000" });
      return false;
    }

    setErrEvent({ ...errEvent, price: '' });
    return true;
  }

  function validateImg(e) {
    e.preventDefault();
    const file = e.target.files[0];
    if (file) {
      if (!["image/jpeg", "image/png"].includes(file.type)) {
        // Set error to "File must be jpeg or png format"
        setImage({ img: null, imgErr: "File must be jpeg or png" })
        return false;
      }

      if (file.size > 2 * 1024 * 1024) {
        // Set error to "File size must be under 2MB"
        setImage({ ...image, imgErr: "File size must be under 2MB" })
        return false;
      }

      // Reset error
      // Set file as image state
      setImage({ img: file, imgErr: '' })
      return true;
    }

  }



  const addEvent = async (e) => {
    e.preventDefault();
    
    for (const obj in errEvent) {
      if (errEvent[obj] !== '' || Event[obj] === '' || image.imgErr !== '') {
        setValidationErr({ error: true, msg: "Please provide valid data" })
        setTimeout(() => { setValidationErr({ error: false, msg: '' }) }, 5000);
        return null;
      }
    }
    const eventData = {
      title: Event.title,
      description: Event.description,
      location: Event.location,
      date: Event.date,
      time: Event.time,
      totalSeats: Event.totalSeats,
      price: Event.price
    };

    const formData = new FormData();
    formData.append("event", new Blob([JSON.stringify(eventData)], { type: "application/json" }));
    formData.append("file", image.img);

    setLoading(true);
    try {
      const req = await fetch(`${BASE_URL}/organizer/event`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${localStorage.getItem('token')}`,
          // "Content-Type": "multipart/form-data" // Do not use this in fetch api it create boundary error in java
          // Browser automatically create content-type
        },
        body: formData
      });

      const res = await req.json();
      // console.log(res);
      if (res !== null) {
        setAddEventMsg({ error: false, msg: res.message });
      } else {
        setAddEventMsg({ error: true, msg: "Something went wrong. Please try again later" });
      }
    } catch (err) {
      console.log(err);
      setAddEventMsg({ error: true, msg: "Something went wrong. Please try again later" });
    }finally{
      setLoading(false);
    }


    // Reset the all input states

    setImage({ img: null, imgErr: '' });
    setEvent({
      title: "",
      description: "",
      location: "",
      date: "",
      time: "",
      totalSeats: "",
      price: ""
    })
    setTimeout(() => {
      setAddEventMsg({ error: false, msg: '' });
    }, 5000);
  }

  const editEvent = async (e) => {

    e.preventDefault();
    

      console.log(image);
     for (const obj in errEvent) {
      if (errEvent[obj] !== '' || Event[obj] === '' || image.imgErr !== '') {
        setValidationErr({ error: true, msg: "Please provide valid data" })
        setTimeout(() => { setValidationErr({ error: false, msg: '' }) }, 5000);
        return null;
      }
    }
    const updatedEvent = {
      title: Event.title,
      description: Event.description,
      location: Event.location,
      date: Event.date,
      time: Event.time,
      totalSeats: Event.totalSeats,
      price: Event.price
    };

    setLoading(true);
    const formData = new FormData();
    formData.append("updatedEvent", new Blob([JSON.stringify(updatedEvent)], {type:"application/json"}));
    formData.append("file", image.img);
    try {
      const req = await fetch(`${BASE_URL}/organizer/event/${currentId}`, {
        method: "PUT",
        headers: {
          "Authorization": `Bearer ${localStorage.getItem('token')}`,
          // "Content-Type": "application/json"
        },
        body: formData
      });

      const res = await req.json();
      console.log(res)
      if(res !== null){
        setAddEventMsg({error: false, msg: res.message});
      }else{
        setAddEventMsg({error: true, msg: "Something went wrong. Please try again later"});
      }
    } catch (err) {
      console.log(err);
      setAddEventMsg({error: true, msg: "Something went wrong. Please try again later"});
    }finally{
      setLoading(false);
    }

     setTimeout(() => {
      setAddEventMsg({error: false, msg:''});
    }, 5000);
  }

 


  useEffect(() => {
    if (initialValues) {
      setEvent({
        title: initialValues.title || "",
        description: initialValues.description || "",
        location: initialValues.location || "",
        date: initialValues.date || "",
        time: initialValues.time || "",
        totalSeats: initialValues.totalSeats || "",
        price: initialValues.price || ""
      });
      setCurrentId(initialValues.id);
    }
    setLoading(false);
    
  }, [initialValues])

  if(loading) return (<Spinner/>)


  return (
    <>
      {addEventMsg.msg && <div className={`text-center text-xl mt-5 font-bold ${addEventMsg.error ? 'text-red-500' : 'text-green-500'}`}>{addEventMsg.msg}</div>}
      {validationErr.msg && <div className={`text-center text-xl mt-5 font-bold ${validationErr.error ? 'text-red-500' : 'text-green-500'}`}>{validationErr.msg}</div>}


      {Event && <div className='flex flex-col gap-y-5 justify-center items-center-safe min-h-screen'>
        <h1 className='text-2xl font-bold mt-5'>{initialValues ? 'Update Event' : 'Add New Event'}</h1>
        <form onSubmit={initialValues?editEvent:addEvent} className='flex flex-col gap-4 w-1/2' action="">
          <label className='font-semibold' htmlFor="title">Enter Title</label>
          <input id='title' onChange={(e) => validateTitle(e)} value={Event.title} className='border border-gray-600 rounded px-2 py-1' type="text" placeholder="Event Title" />
          {errEvent.title && <p className='text-red-500'>{errEvent.title}</p>}
          <label className='font-semibold' htmlFor="desc">Enter Description</label>
          <textarea id='desc' onChange={(e) => validateDesc(e)} value={Event.description} className='border border-gray-600 rounded px-2 py-1' placeholder="Event Description"></textarea>
          {errEvent.description && <p className='text-red-500'>{errEvent.description}</p>}

          <label className='font-semibold' htmlFor="img">Upload Image</label>
          <input id='img' onChange={(e) => validateImg(e)} className='border border-gray-600 rounded px-3 py-2 text-gray-400 file:font-bold file:text-black file:mx-2 cursor-pointer' type="file" accept='image/*' />
          {image.imgErr && <p className='text-red-500'>{image.imgErr}</p>}
          {/* Show only file name */}
          {image.img && <p className='text-sm text-gray-600'>Selected file: {image.img.name}</p>}
          {!image.img && initialValues?.imageUrl && (<p className='text-sm text-gray-600'>
            Current file: {initialValues.imageUrl.split('/').pop()}
          </p>)}
          <label className='font-semibold' htmlFor="date">Enter Date</label>
          <input id='date' onChange={(e) => validateDate(e)} value={Event.date} className='border border-gray-600 rounded px-2 py-1' type="date" placeholder="Event Date" />
          {errEvent.date && <p className='text-red-500'>{errEvent.date}</p>}
          <label className='font-semibold' htmlFor="time">Enter Time</label>
          <input id='time' onChange={(e) => validateTime(e)} value={Event.time} className='border border-gray-600 rounded px-2 py-1' type="time" placeholder="Event Time" />
          {errEvent.time && <p className='text-red-500'>{errEvent.time}</p>}
          <label className='font-semibold' htmlFor="location">Enter Location</label>
          <input id='location' onChange={(e) => validateLocation(e)} value={Event.location} className='border border-gray-600 rounded px-2 py-1' type="text" placeholder="Event Location" />
          {errEvent.location && <p className='text-red-500'>{errEvent.location}</p>}
          <label className='font-semibold' htmlFor="totalSeats">Enter Total Seats</label>
          <input id="totalSeats" onChange={(e) => validateSeats(e)} value={Event.totalSeats} className='border border-gray-600 rounded px-2 py-1' type="number" placeholder="Total Seats" />
          {errEvent.totalSeats && <p className='text-red-500'>{errEvent.totalSeats}</p>}
          <label className='font-semibold' htmlFor="price">Enter Price</label>
          <input id='price' onChange={(e) => validatePrice(e)} value={Event.price} className='border border-gray-600 rounded px-2 py-1' type="number" placeholder="Price" />
          {errEvent.price && <p className='text-red-500'>{errEvent.price}</p>}
          <button className='w-full bg-green-500 py-2 px-1 rounded text-lg font-semibold mb-10 hover:bg-green-600 cursor-pointer' type="submit">{initialValues ? 'Update Event' : 'Add Event'}</button>
        </form>
      </div>}
    </>
  )
}

export default EventForm;