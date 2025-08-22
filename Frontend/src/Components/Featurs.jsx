
const Featurs = () => {
  return (
    <>
 <section className="feature mt-[-5px]">
      <h1 className="text-4xl font-bold text-center mt-2 py-2">Everything You Need for Hassle-Free Event Booking</h1>
      <div className="card-container mt-4 grid grid-cols-1 md:grid-cols-3 gap-5 mx-auto max-w-6xl p-6">
        <div className="card p-6 text-center rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-2">Instant Online Booking</h2>
          <p className="font-semibold text-gray-600">Reserve your seats in just a few clicks with our fast and secure booking system.</p>
        </div>
         <div className="card  p-6 text-center rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-2">Real-Time Availability</h2>
          <p className="font-semibold text-gray-600">Always see the latest seat availability so you never miss out on your favorite events.</p>
        </div>
         <div className="card  p-6 text-center rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-2">Easy Payment Options</h2>
          <p className="font-semibold text-gray-600">Pay your way with multiple payment methods, from cards to UPI and wallets.</p>
        </div>
      </div>
    </section>

    </>
  )
}

export default Featurs
