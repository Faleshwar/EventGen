import { Link } from "react-router-dom"

const Footer = () => {
  return (
    <>
  <footer className="py-12 bg-gray-900 text-gray-300">
    <div className="card-container mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-4 gap-x-2 px-4">
      <div className="brand-info">
        <h1 className="text-xl font-bold mb-4 text-white">Event Gen</h1>
        <p className="text-sm">Your go-to platform for booking the most exciting events in your city.</p>
      </div>
      <div className="quick-links">
        <h3 className="font-semibold mb-4 text-white">Quick Links</h3>
        <div className="links flex flex-col gap-y-4">
          <Link to={"/"}>Home</Link>
          <Link to={"/"}>Find Events</Link>
          <Link to={"/"}>Pricing</Link>
          <Link to={"/"}>About Us</Link>
        </div>
      </div>
      <div className="support">
         <h3 className="text-white font-semibold mb-4">Supports</h3>
        <div className="links flex flex-col gap-y-4">
          <Link to={"/"}>Contact Us</Link>
          <Link to={"/"}>FAQs</Link>
          <Link to={"/"}>Terms of Service</Link>
          <Link to={"/"}>Privacy Policy</Link>
        </div>
      </div>
      <div className="stay-connected">
        <h3 className="text-white font-semibold mb-4">Stay Connected</h3>
        <div className="links mb-4">
          <Link className="" to={"/"}>FB</Link>
          <Link className="ml-2" to={"/"}>IG</Link>
          <Link className="ml-2" to={"/"}>IW</Link>
          <Link className="ml-2" to={"/"}>LI</Link>
        </div>
        <form action="" className="flex">
          <input type="text" placeholder="Your Email" className="w-full px-3 py-2 rounded-l bg-gray-800 text-gray-200 focus:outline-none" />
          <button className="bg-purple-500 px-4 py-2 rounded-r hover:bg-purple-600 text-white">Subscribe</button>
        </form>

      </div>

    </div>

    <div className="bottom-bar text-center text-sm border-t border-gray-700 pt-4 mt-8">
      © {new Date().getFullYear()} EventGen. All rights reserved.
    </div>
  </footer>

    </>
  )
}

export default Footer
