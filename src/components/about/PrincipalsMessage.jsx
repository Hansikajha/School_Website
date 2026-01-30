import React from "react";

export default function PrincipalsMessage() {
  return (
    <section className="flex flex-col md:flex-row items-center md:items-start gap-8 bg-[#faf8f3] py-20 px-6">
       
      <img
        src= "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=400&h=400&fit=crop"
        alt="Principal"
        className="w-40 h-40 md:w-58 md:h-73 rounded-md object-cover shadow-md"
      />

      <div className="bg-gray-50 p-6 rounded-md shadow flex-1">
        <p className="italic text-gray-700 mb-4">
          "At XYZ Academy, we believe that every child possesses unique gifts
          waiting to be discovered. Our role is to nurture these talents while
          instilling the values of integrity, curiosity, and compassion. Together
          with our dedicated faculty and supportive families, we create an
          environment where students don't just learn—they flourish."
        </p>
        <p className="text-gray-600">
          Education is not merely about preparing our students for examinations; it's
          about preparing them for life. We encourage them to ask questions,
          embrace challenges, and never stop growing. I invite you to join our
          community and experience the difference.
        </p>
        <p className="mt-4 font-semibold text-gray-800">Dr. Margaret Chen</p>
        <p className="text-gray-500 text-sm">Principal, XYZ Academy</p>
      </div>
    </section>
  );
}
