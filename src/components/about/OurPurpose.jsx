const OurPurpose = () => {
  return (
    <section className="bg-[#faf8f3] py-20 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Section Title */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">
            Our Purpose
          </h2>
          <div className="w-16 h-1 bg-red-600 mx-auto mt-4" />
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-10">
          
          {/* Mission Card */}
          <div className="bg-white rounded-2xl p-10 shadow-lg">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center mb-6">
              <div className="w-5 h-5 rounded-full border-2 border-emerald-700 flex items-center justify-center">
                <div className="w-2 h-2 bg-emerald-700 rounded-full" />
              </div>
            </div>

            <h3 className="text-xl font-serif font-bold mb-4">
              Our Mission
            </h3>

            <p className="text-slate-600 leading-relaxed">
              To provide an exceptional educational experience that empowers
              every student to achieve academic excellence, develop strong moral
              character, and become compassionate global citizens prepared to
              lead and serve in an ever-changing world.
            </p>
          </div>

          {/* Vision Card */}
          <div className="bg-white rounded-2xl p-10 shadow-lg">
            <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center mb-6">
              <div className="w-5 h-3 border-2 border-orange-500 rounded-full relative">
                <div className="w-2 h-2 bg-orange-500 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
            </div>

            <h3 className="text-xl font-serif font-bold mb-4">
              Our Vision
            </h3>

            <p className="text-slate-600 leading-relaxed">
              To be a beacon of educational excellence, recognized for
              cultivating innovative thinkers, ethical leaders, and lifelong
              learners who positively impact their communities and embrace the
              challenges of tomorrow with confidence and integrity.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}

export default OurPurpose
