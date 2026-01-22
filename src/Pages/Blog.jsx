import BlogCard from "../component/BlogCard";
import { blogs } from "../assets/asstes";
import Heading from "../component/Heading";

const Blog = () => {
  return (
    <section className="w-full py-12 ">
     
      <Heading value="Latest Blogs"/>
        <p className="text-center text-gray-600 max-w-2xl mx-auto ">
        Explore tips, trends, ideas, and everything you need to know about flowers,
        bouquets, floral decor, and gifting.
      </p>

      <div className="grid gap-6 m-20">
        {blogs.map((blog) => (
          <BlogCard
            key={blog.id}
            image={blog.image}
            title={blog.title}
            date={blog.date}
            desc={blog.desc}
          />
        ))}
      </div>
    </section>
  );
};

export default Blog;
