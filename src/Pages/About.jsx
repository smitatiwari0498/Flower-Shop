import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <h1 className="text-4xl font-bold text-orange-500 text-center mb-6">
          About Bloom & Petal
        </h1>
        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
          Bloom & Petal is more than just a flower shop. We believe flowers speak
          emotions words cannot express. Every bouquet we create is designed to
          spread happiness, love, and warmth.
        </p>

        {/* Content Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Image */}
          <img
            src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6"
            alt="Flowers"
            className="rounded-2xl shadow-lg"
          />

          {/* Text */}
          <div>
            <h2 className="text-2xl font-semibold text-orange-500 mb-4">
              Our Story
            </h2>
            <p className="text-gray-700 mb-4">
              Started with a small dream and a love for nature, Bloom & Petal was
              founded to bring fresh, handpicked flowers to every special moment
              of your life. From birthdays to weddings, our flowers add color to
              your memories.
            </p>
            <p className="text-gray-700">
              We work closely with local growers to ensure quality, freshness,
              and sustainability. Every arrangement is crafted with care and
              passion by our expert florists.
            </p>
          </div>
        </div>

        {/* Values Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-semibold text-center text-orange-500 mb-8">
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="text-xl font-semibold text-orange-500 mb-2">
                Fresh Flowers
              </h3>
              <p className="text-gray-600">
                We deliver fresh and premium quality flowers sourced directly
                from trusted farms.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="text-xl font-semibold text-orange-500 mb-2">
                Custom Designs
              </h3>
              <p className="text-gray-600">
                Each bouquet is uniquely designed to match your occasion and
                personal style.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="text-xl font-semibold text-orange-500 mb-2">
                Timely Delivery
              </h3>
              <p className="text-gray-600">
                We ensure safe and on-time delivery so your moments stay
                special.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
