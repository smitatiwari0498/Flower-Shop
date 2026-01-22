const ProductCommingSoon = () => {
  return (
    <section className="w-full ">
      <div className="bg-white border border-gray-100 rounded-xl flex flex-col items-center justify-center py-16 px-10 text-center shadow-sm">
        
        <img
          src="https://placehold.co/300x200/fff5e6/ff7a00?text=Coming+Soon"
          alt="Coming Soon"
          className=" max-w-500  rounded-md object-cover mb-2"
        />

        <h2 className="text-2xl font-semibold text-gray-800 mb-2">
          New Products Coming Soon
        </h2>

        <p className="text-gray-600 text-sm max-w-md">
          We’re updating this section with the latest items. Check back shortly.
        </p>
      </div>
    </section>
  );
};

export default ProductCommingSoon;
