import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './Components/LandingPage'
import Login from './Pages/Login'
import Signup from './Pages/Signup'

import EventDetails from './Pages/EventDetails'
import BookedEvents from './Pages/BookedEvents'
import EventForm from './Pages/Organizer/EventForm'
import MyEvents from './Pages/Organizer/MyEvents'
import EditEvent from './Pages/Organizer/EditEvent'
import Profile from './Pages/Profile'
import UserDetailsForm from './Pages/UserDetailsForm'
import UserDetailsEdit from './Pages/UserDetailsEdit'
import ProtectedRoute from './Components/ProtectedRoute'
import { lazy } from 'react'
import {AuthProvider } from './Auth/AuthContext'
import AddEvent from './Pages/Organizer/AddEvent'
import Spinner from './Components/Spinner'
import AddDetails from './Pages/AddDetails'


const EventList = lazy(()=>import('./Pages/EventList')) 

function App() {

  
  return (
    <AuthProvider>
    <Router>
      <Routes>
        
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path='/signup' element={<Signup/>}/>
        <Route path="/events" element={<EventList />} />

        
        <Route path='/edetails' element={<EventDetails/>}/>
        <Route path='/booked-events' element={<BookedEvents/>}/>
        <Route path='/profile' element={<Profile/>}/>
        <Route path='/userd-form' element={<AddDetails/>}/>
        <Route path='/userd-edit' element={<UserDetailsEdit/>} />

        <Route path='/event-form' element={
          <ProtectedRoute role="ROLE_ORGANIZER">
            <AddEvent/>
          </ProtectedRoute>
        }/>
        <Route path='/my-events' element={
          <ProtectedRoute role="ROLE_ORGANIZER">
            <MyEvents/>
          </ProtectedRoute>
        }/>
        <Route path='/edit-event' element={
          <ProtectedRoute role="ROLE_ORGANIZER">
            <EditEvent/>
          </ProtectedRoute>
        }/>

        <Route path='spin' element={
          <Spinner/>
        }/>
       
      </Routes>
    </Router>
    </AuthProvider>
   
  )
}

export default App
