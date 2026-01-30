import { useState, useEffect, useRef } from "react";
import { FaChevronLeft, FaChevronRight } from  "react-icons/fa"

const slides = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    },
    {
        id: 3,
        image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d",
    },
]

const AUTO_SLIDE_DELAY = 5000 //5SEC

const Slider =()=>{
  const [current, setCurrent] = useState(0) 
  const timerRef = useRef(null) //used to store the auto-slider timer

  const resetTimer = () => {
    if (timerRef.current){
        clearInterval(timerRef.current) //prevents multiple timers from running at the same time
    }
    timerRef.current = setInterval(nextSlide, AUTO_SLIDE_DELAY) //starts a new timer , nexrSlide runs automatically after every AUTO_SLIDE_DELAY time, the new timer ID is saved in timerRef.current
  } 
   
  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 :   prev + 1)) // prev is the current slide no, slides.length - 1 means the last slide, if you are already on the last slide, it goes back to slide 0(the first slide), otherwise it increases the slide number by 1.
  } 

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1)) // if the current slide is 0(first slide) it jumps to the last slide, otherwise it decreases the slide number by 1
  }

  const handleNext = () => {
    nextSlide()
    resetTimer()
  }

  const handlePrev = () => {
    prevSlide()
    resetTimer()
  }

  useEffect(() => {
    resetTimer()
    return () => clearInterval(timerRef.current)
  }, [])

  return(
    <div className="relative h-screen w-full overflow-hidden">
     {/* Slides */}
     {slides.map((slide, index) => (
        <div
         key={slide.id}
         className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ${
            index === current ? "opacity-100" : "opacity-0"
         }`}
         style={{backgroundImage: `url(${slide.image})`}}
        />
     ))}
    {/* Left Arrow */}
      <button
        onClick={handlePrev}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-10 
                   rounded-full bg-black/40 p-3 text-white
                   hover:bg-black/70 transition"
      >
        <FaChevronLeft size={24} />
      </button>

      {/* Right Arrow */}
      <button
        onClick={handleNext}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-10 
                   rounded-full bg-black/40 p-3 text-white
                   hover:bg-black/70 transition"
      >
        <FaChevronRight size={24} />
      </button>
    </div>
  )
}

export default Slider