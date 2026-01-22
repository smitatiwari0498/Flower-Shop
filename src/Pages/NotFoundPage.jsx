import React from "react";
import { asstes } from "../assets/asstes";


const NotFoundPage = () => {
  return (
    <div className="flex flex-col items-center justify-center h-[70vh] text-center">
  
      <img src={asstes.notFound} style={{"height":"200px","width":"400px"}}/>
      <h1 className="text-3xl md:text-4xl font-semibold text-black mb-2">
        404 Not Found
      </h1>

     
      <p className="text-gray-600 text-xs md:text-sm mb-4">
        The page or product you’re looking for doesn’t exist.
      </p>

      
    </div>
  );
};

export default NotFoundPage;
