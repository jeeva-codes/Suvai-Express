import React from 'react'
import Footercom from '../components/Footercom';

function About() {
  return (
    <div>
      <section className="bg-white py-12 px-6 lg:px-20">
      <div className="flex flex-col md:flex-row items-center gap-8 mb-16">
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-emerald-700 mb-4">
            Traditional Tamil Nadu Delicacies
          </h2 >
          <p className="text-gray-600 leading-relaxed mb-4">
            Experience the rich flavors of Tamil Nadu with our authentic
            recipes passed down through generations. From fluffy Idlis and crispy
            Dosas to aromatic Chettinad curries, every dish is prepared with love
            and tradition.
          </p>
          <p className="text-gray-600">
            We use fresh ingredients and age-old techniques to give you the
            true taste of Tamil heritage on your plate.
          </p>
        </div>
        <div className="flex-1">
          <img
            src="/images/delicious-food-table.jpg"
            alt="Traditional Tamil Nadu Food"
            className="rounded-xl shadow-lg w-full object-cover"
          />
        </div>
      </div>

      <div className="flex flex-col md:flex-row-reverse items-center gap-8">
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-emerald-700 mb-4">
            Fast & Fresh Delivery
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            We ensure your favorite meals reach your doorstep fresh and hot. Our
            delivery service is quick, reliable, and available across the city.
          </p>
          <p className="text-gray-600">
            Whether it’s breakfast, lunch, or dinner, you can count on us for
            timely service with a smile.
          </p>
        </div>
        <div className="flex-1">
          <img
            src="/images/8623830_3957701.jpg"
            alt="Food Delivery"
            className="rounded-xl shadow-lg w-full object-cover"
          />
        </div>
      </div>
    </section>
    <Footercom/>
    </div>
  );
}
export default About