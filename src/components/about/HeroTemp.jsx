
const HeroTemp = () => {
    return (

        <section className="relative w-full h-[70vh] overflow-hidden">
         
         {/* Image */}
         <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1920&q=80')",
          }}
         />

         {/* Overlay */}
         <div className="absolute inset-0 bg-emerald-900/70" />

         {/* Content */}
         <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
         
         {/* Badge */}
         <span className="mb-6 px-6 py-2 text-sm tracking-widest text-yellow-200 border border-yellow-200 rounded-full">
           ESTABLISHED 1952
         </span>

         {/* HEADING */}
         <h1 className="text-white text-4xl md:text-6xl font-serif font-bold mb-6">
           About XYZ Academy
         </h1>

         {/* Description */}
         <p className="max-w-3xl text-white text-lg md:text-xl leading-relaxed">
          Nurturing minds, building character, and inspiring futures for over
          seven decades. Where every student discovers their potential in a
          community built on excellence and compassion.
         </p>
         </div>

         {/* Curved Buttom */}
         <svg
          className="absolute bottom-0 w-full"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
         >
          <path 
           d="M0,60 C240,120 480,120 720,100 960,80 1200,40 1440,60 L1440,120 L0,120 Z"
           fill="#ffffff"
          />
         </svg>
        </section>
        
        
    )
}

export default HeroTemp
