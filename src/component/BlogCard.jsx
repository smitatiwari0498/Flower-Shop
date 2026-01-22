const BlogCard = ({ image, title, date, desc }) => {

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 flex flex-col md:flex-row gap-5 border border-gray-200 hover:shadow-md transition">
      
      
      <img
        src={image}
        alt={title}
        className="w-full md:w-50 h-50 object-cover rounded-lg"
      />

    
      <div className="flex flex-col justify-evenly">
       
        <h2 className="text-xl font-semibold text-gray-800 ">{title}</h2>

        <p className="text-gray-600 text-xs">
          {desc}
        </p>

        <p className=" text-xs  text-gray-500 ">{date}</p>

        <div className="flex items-center  text-orange-500  text-xs  font-medium ">
          ⭐ 4.8/5
          <span className="text-gray-500  text-xs ">(92 people liked this blog)</span>
        </div>

        <div className="flex gap-2">
          <button className="border border-orange-500 text-orange-500 px-2 py-1 rounded-md  text-xs  hover:bg-orange-50">
            Read More
          </button>

          <button className="bg-orange-500 text-white px-2 py-1 rounded-md  text-xs  hover:bg-orange-600">
            Share Blog
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
