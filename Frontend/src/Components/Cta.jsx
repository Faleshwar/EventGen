import { Link } from "react-router-dom"


const Cta = () => {
  return (
    <>
   
   <section className="cta w-full bg-gradient-to-r from-blue-400 to-pink-400 text-black p-18 mt-4">
    <h2 className="text-center text-3xl font-bold">Your Next Event Awaits</h2>
    <p className="text-center font-semibold">Find and book the best events in your city — fast, easy, and secure.</p>
    <div className="action text-center mt-5">
      <Link className="bg-black px-8 py-3 rounded font-bold text-white hover:bg-white hover:text-black" to={"/events"}>Find Events</Link>
    </div>
   </section>

    </>
  )
}

export default Cta
