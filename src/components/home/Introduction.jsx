import { Link } from "react-router-dom";

const Introduction = () => {
  return (
    <section className="py-20 bg-green-50">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 items-center gap-16">
        
        {/* Left Content */}
        <div>
          <span className="inline-block w-12 h-1 bg-red-500 mb-6"></span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Learning Beyond Classrooms
          </h2>

          <p className="text-gray-500 max-w-md mb-6">
            Problems trying to resolve the conflict between the two major realms
            of Classical physics: Newtonian mechanics
          </p>

          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-green-700 font-medium hover:underline"
          >
            Learn More →
          </Link>
        </div>

        {/* Right Image */}
        <div className="relative flex justify-center">
          <div className="absolute -top-6 -right-6 w-72 h-72 bg-pink-50 rounded-2xl -z-10"></div>

          <img
            src="https://images.unsplash.com/photo-1607746882042-944635dfe10e"
            alt="Student"
            className="w-90 rounded-xl object-cover"
          />
        </div>

      </div>
    </section>
  );
};

export default Introduction;
