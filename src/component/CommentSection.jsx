import React from "react";
import Heading from "./Heading";
import { asstes } from '../assets/asstes'

// Example dynamic data
const Comment = [
  {
    id: 1,
    name: "Atena",
    avatar: asstes.Ellipse,
    comment:
      "i'm buying flower from them every weak, always fresh flowers and beautiful... love’em so much..keep going",
    rating: 4,
  },
  {
    id: 2,
    name: "Pop Boy",
    avatar: asstes.Ellipse1,
    comment: "i get flowers from them for my baby mama, she love them so much",
    rating: 5,
  },
  {
    id: 3,
    name: "Young Girl",
    avatar:asstes.Ellipse2,
    comment:
      "Drip too hard, don't stand too close. You gon' fuck around and drown off this wave",
    rating: 1,
  },
];

function CommentSection() {
  return (
    <section className="py-10 bg-gray-50">
      <Heading value="Comments"/>

      <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 ">
        {Comment.map((item,index) => (
          <div
            key={item.id || index}
            className="bg-white p-4 rounded-xl shadow-sm border border-gray-100"
          >
            <div className="flex items-center gap-3 mb-3">
              <img
                src={item.avatar}
                alt={item.name}
                className="w-7 h-7 rounded-full object-cover"
              />
              <h3 className=" text-xs font-semibold  text-gray-800">{item.name}</h3>
            </div>

            <p className="text-gray-600 text-xs leading-relaxed">
              {item.comment}
            </p>
            

            <div className="flex mt-3">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className={
                    i < item.rating ? "text-orange-500" : "text-gray-300"
                  }
                >
                  ★
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CommentSection;
