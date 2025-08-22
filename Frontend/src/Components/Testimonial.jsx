
const Testimonial = () => {
  return (
    <>
   <section className="testimonials my-4">
      <h1 className="text-center text-4xl font-bold">What People Are Saying</h1>
      <div className="card-container grid grid-cols-1 md:grid-cols-3 mx-auto mt-4 max-w-6xl gap-4 p-4">
        <div className="card border-2 border-transparent shadow-md p-2">
          <h4 className="text-xl font-bold">Bollywood Music Night 2024</h4>
          <p className="italic mt-2">"Booking tickets was so easy! The reminders kept me on track, and check-in was smooth. Highly recommend this platform.</p>
          <p className="author font-semibold text-right">- Priya Sharma</p>
        </div>
        <div className="card border-2 border-transparent shadow-md p-2">
          <h4 className="text-xl font-bold">Startup Tech Fest</h4>
          <p className="italic mt-2">"I loved the real-time seat availability feature. No confusion, no stress — just booked and enjoyed my event!"</p>
          <p className="author font-semibold text-right">- Raj Verma</p>
        </div>
        <div className="card border-2 border-transparent shadow-md p-2">
          <h4 className="text-xl font-bold">Food Carnival 2024</h4>
          <p className="italic mt-2">"Great experience! Payment was quick, and I got my e-ticket instantly. Can't wait for my next booking."</p>
          <p className="author font-semibold text-right">- Ananya Gupta</p>
        </div>
      </div>
   </section>


    </>
  )
}

export default Testimonial
