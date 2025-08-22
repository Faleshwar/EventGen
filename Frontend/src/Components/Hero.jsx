import concert from '../assets/img/concert.jpg';

const Hero = () => {
  return (
   <>
   <section className='h-[70vh] bg-yellow-300'>
    <div className='relative w-full h-full'>
<img className='w-full h-full object-cover' src={concert} alt="Concert" />
<div className="content absolute top-[45%] left-[15%] text-white bg-[rgba(0,0,0,0.15)] inset-0">
      <h1 className='text-4xl font-bold text-left '>Book Events Effortlessly — Anytime, Anywhere</h1>
      <p className='mt-2 text-left max-w-[40%]'>Discover, book, and manage your favorite events with just a few clicks. From concerts to conferences, we make planning seamless and stress-free.</p>
      <button className='mt-4 bg-blue-400 text-black px-4 py-1 rounded-md hover:scale-105 font-bold'>Book Now</button>
    </div>
    </div>
    
    
   </section>
   </>
  )
}

export default Hero
