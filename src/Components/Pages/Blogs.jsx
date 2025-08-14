import sectionElement from "../../assets/section-element.png";
import Element1 from "../../assets/element-1.png";
import Element2 from "../../assets/element-2.png";
import Element3 from "../../assets/element-3.png";

import blog1 from "../../assets/blog-2.jpg";
import blog2 from "../../assets/blog-3.jpg";
import blog3 from "../../assets/blog-4.jpg";
import blog4 from "../../assets/blog-5.jpg";
import blog5 from "../../assets/blog-6.jpg";
import blog6 from "../../assets/blog-12.jpg";
import avatar from "../../assets/review-7.jpg";
import { Link } from "react-router";

const Blog = () => {
  return (
    <>
      {/* Section banner */}
      <div className="section-banner mt-5 pt-6 relative flex items-center justify-center">
        <img
          src={sectionElement}
          className="w-full h-full section-banner-element-1 absolute"
          alt=""
        />
        <img
          src={sectionElement}
          className="w-full h-full section-banner-element-2 absolute"
          alt=""
        />
        <img
          src={Element1}
          className="w-full h-full  section-banner-element-3 absolute"
          alt=""
        />
        <img
          src={Element2}
          className="w-full h-full  section-banner-element-4 absolute"
          alt=""
        />
        <img
          src={Element3}
          className="w-full h-full  section-banner-element-5 absolute"
          alt=""
        />
        <div className="section-banner-content flex items-center flex-col text-center z-[55]">
          <h1 className="text-7xl font-semibold">Our Blogs</h1>
          <div className="mt-10 bg-[#D5F1F1] w-[250px] p-2 text-xl rounded">
            <Link to="/">Home</Link> &nbsp; / &nbsp;{" "}
            <span className="text-gray-500"> Blog </span>
          </div>
        </div>
      </div>

      <section className="bg-[#F9FEFE] py-[60px] w-full pb-0">
        <div className="w-full lg:w-[95%] mx-auto py-16 px-8 md:px-14 bg-white rounded-[20px] shadow-xl relative z-[10]">
          {/* Section Heading */}
          <div className="text-center mb-16">
            <span className="bg-[#D5F1F1] text-xs px-4 py-1 rounded-full uppercase tracking-widest text-gray-600">
              Blog
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold mt-4 text-[#1D2B3A]">
              Popular publications
            </h2>
          </div>

          {/* Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {[
              {
                image: blog1,
                date: "15.05.2024",
                title:
                  "The best travel insurance company for your holiday trip",
              },
              {
                image: blog2,
                date: "12.03.2024",
                title: "Ultimate Guide to Traveling When You Have No Money",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 group border border-gray-100"
              >
                <div className="overflow-hidden rounded-t-3xl">
                  <img
                    src={item.image}
                    alt="Blog"
                    className="w-full h-[320px] object-cover transform transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 bg-[#F4FCFC] rounded-b-3xl">
                  <div className="flex items-center text-sm text-gray-500 gap-2 mb-4">
                    <img
                      src={avatar}
                      alt="Author"
                      className="w-7 h-7 rounded-full object-cover"
                    />
                    <span className="font-medium text-gray-700">Paul T.</span>
                    <span className="w-1 h-1 bg-gray-400 rounded-full" />
                    <span className="flex items-center gap-1">
                      <i className="ri-calendar-line text-base" /> {item.date}
                    </span>
                  </div>
                  <h3 className="font-semibold text-[20px] text-[#1D2B3A] mb-3 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-[15px] mb-6">
                    Accusantium doloremque laudantium, totam rem aperiam beatae
                    vitae dicta sunt, explicabo
                  </p>
                  <a
                    href="#"
                    className="text-sm font-semibold text-[#1D2B3A] inline-flex items-center group"
                  >
                    <span className="border-b border-dotted border-[#1D2B3A]">
                      READ MORE
                    </span>
                    <span className="ml-1 transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Description + Button Row */}
          <div className="mt-16 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <p className="text-[#2A4B5E] text-sm md:text-base max-w-3xl">
              Accusantium doloremque laudantium, totam rem aperiam eaque ipsa,
              quae ab illo inventore veritatis et quasi architecto beatae vitae
              dicta sunt, explicabo.
            </p>
            <button className="bg-[#ECB934] hover:bg-[#d6a523] text-white font-semibold px-8 py-4 rounded-full transition duration-300 whitespace-nowrap">
              VIEW ALL
            </button>
          </div>
        </div>
      </section>
      <div className="w-full lg:px-[12%] px-[8%] flex flex-col items-center justify-center gap-10 py-[100px] z-[999] relative overflow-hidden bg-transparent">
        {/* Section Heading */}
        <span className="bg-[#D5F1F1] text-xs px-4 py-1 rounded-full uppercase tracking-widest text-gray-600">
          Our Blog
        </span>
        <h2 className="text-3xl sm:text-4xl font-semibold text-[#1D2B3A] text-center">
          Latest Blog Publications
        </h2>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full text-left">
          {/* Card 1 */}
          <div className="bg-white rounded-[20px] shadow-md hover:shadow-xl transition-all duration-300 group overflow-hidden">
            <div className="overflow-hidden">
              <img
                src={blog3}
                alt="Senior Travel Insurance"
                className="w-full h-56 object-cover transform transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-4 bg-[#F2FBFB]">
              <div className="flex items-center text-sm text-gray-500 gap-2 mb-3">
                <img
                  src={blog3}
                  alt="Sarah W."
                  className="w-6 h-6 rounded-full object-cover"
                />
                <span>Sarah W.</span>
                <span className="w-1 h-1 bg-gray-400 rounded-full" />
                <span>18.10.2024</span>
              </div>
              <h3 className="font-semibold text-lg text-[#1D2B3A] mb-2 leading-snug">
                Why your next amazing adventure should be on the beach
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                A comprehensive comparison of top travel insurance providers
                tailored for older travelers.
              </p>
              <a
                href="#"
                className="text-sm font-semibold text-[#1D2B3A] inline-flex items-center group blog-card-link"
              >
                READ MORE
                <span className="ml-1 group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </a>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-[20px] shadow-md hover:shadow-xl transition-all duration-300 group overflow-hidden">
            <div className="overflow-hidden">
              <img
                src={blog2}
                alt="Travel Packing"
                className="w-full h-56 object-cover transform transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-4 bg-[#F2FBFB]">
              <div className="flex items-center text-sm text-gray-500 gap-2 mb-3">
                <img
                  src={blog2}
                  alt="John D."
                  className="w-6 h-6 rounded-full object-cover"
                />
                <span>John D.</span>
                <span className="w-1 h-1 bg-gray-400 rounded-full" />
                <span>10.10.2024</span>
              </div>
              <h3 className="font-semibold text-lg text-[#1D2B3A] mb-2 leading-snug">
                The Best Travel Insurance Companies for Seniors
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Essential travel hacks for saving space, avoiding airline fees,
                and keeping everything organized.
              </p>
              <a
                href="#"
                className="text-sm font-semibold text-[#1D2B3A] inline-flex items-center group blog-card-link"
              >
                READ MORE
                <span className="ml-1 group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </a>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-[20px] shadow-md hover:shadow-xl transition-all duration-300 group overflow-hidden">
            <div className="overflow-hidden">
              <img
                src={blog3}
                alt="Senior Travel Insurance"
                className="w-full h-56 object-cover transform transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-4 bg-[#F2FBFB]">
              <div className="flex items-center text-sm text-gray-500 gap-2 mb-3">
                <img
                  src={blog3}
                  alt="Sarah W."
                  className="w-6 h-6 rounded-full object-cover"
                />
                <span>Sarah W.</span>
                <span className="w-1 h-1 bg-gray-400 rounded-full" />
                <span>18.10.2024</span>
              </div>
              <h3 className="font-semibold text-lg text-[#1D2B3A] mb-2 leading-snug">
                18 Easy Steps for Planning Your Next Trip
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                A comprehensive comparison of top travel insurance providers
                tailored for older travelers.
              </p>
              <a
                href="#"
                className="text-sm font-semibold text-[#1D2B3A] inline-flex items-center group blog-card-link"
              >
                READ MORE
                <span className="ml-1 group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </a>
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-white rounded-[20px] shadow-md hover:shadow-xl transition-all duration-300 group overflow-hidden">
            <div className="overflow-hidden">
              <img
                src={blog4}
                alt="City Escapes"
                className="w-full h-56 object-cover transform transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-4 bg-[#F2FBFB]">
              <div className="flex items-center text-sm text-gray-500 gap-2 mb-3">
                <img
                  src={blog4}
                  alt="Leo K."
                  className="w-6 h-6 rounded-full object-cover"
                />
                <span>Leo K.</span>
                <span className="w-1 h-1 bg-gray-400 rounded-full" />
                <span>05.07.2024</span>
              </div>
              <h3 className="font-semibold text-lg text-[#1D2B3A] mb-2 leading-snug">
                10 easy steps and tips for planning your next vacation
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Get off the beaten path and explore lesser-known cafes, art
                spots, and quiet corners in bustling cities.
              </p>
              <a
                href="#"
                className="text-sm font-semibold text-[#1D2B3A] inline-flex items-center group blog-card-link"
              >
                READ MORE
                <span className="ml-1 group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </a>
            </div>
          </div>

          {/* Card 5 */}
          <div className="bg-white rounded-[20px] shadow-md hover:shadow-xl transition-all duration-300 group overflow-hidden">
            <div className="overflow-hidden">
              <img
                src={blog5}
                alt="Solo Travel"
                className="w-full h-56 object-cover transform transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-4 bg-[#F2FBFB]">
              <div className="flex items-center text-sm text-gray-500 gap-2 mb-3">
                <img
                  src={blog5}
                  alt="Ava M."
                  className="w-6 h-6 rounded-full object-cover"
                />
                <span>Ava M.</span>
                <span className="w-1 h-1 bg-gray-400 rounded-full" />
                <span>22.06.2024</span>
              </div>
              <h3 className="font-semibold text-lg text-[#1D2B3A] mb-2 leading-snug">
                The best travel insurance company for your holiday trip
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Why every traveler should try a solo trip at least once—find
                yourself in the journey, not just the destination.
              </p>
              <a
                href="#"
                className="text-sm font-semibold text-[#1D2B3A] inline-flex items-center group blog-card-link"
              >
                READ MORE
                <span className="ml-1 group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </a>
            </div>
          </div>

          {/* Card 6 */}
          <div className="bg-white rounded-[20px] shadow-md hover:shadow-xl transition-all duration-300 group overflow-hidden">
            <div className="overflow-hidden">
              <img
                src={blog6}
                alt="Food Tours"
                className="w-full h-56 object-cover transform transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-4 bg-[#F2FBFB] ">
              <div className="flex items-center text-sm text-gray-500 gap-2 mb-3">
                <img
                  src={blog6}
                  alt="Maya S."
                  className="w-6 h-6 rounded-full object-cover"
                />
                <span>Maya S.</span>
                <span className="w-1 h-1 bg-gray-400 rounded-full" />
                <span>15.05.2024</span>
              </div>
              <h3 className="font-semibold text-lg text-[#1D2B3A] mb-2 leading-snug">
                Ultimate Guide to Traveling When You Have No Money
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                From Bangkok to Barcelona, these street food experiences are
                worth traveling across the globe for.
              </p>
              <a
                href="#"
                className="text-sm font-semibold inline-flex items-center group blog-card-link"
              >
                READ MORE
                <span className="ml-1 group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Paragraph */}
        <div className="mt-12 text-center text-sm text-[#2A4B5E] max-w-3xl">
          Accusantium doloremque laudantium, totam rem aperiam eaque ipsa, quae
          ab illo inventore veritatis et quasi architecto
          <br />
          beatae vitae dicta sunt, explicabo.
        </div>
      </div>

      <section className="bg-[#F9FEFE] py-[150px] w-full">
        <div className="w-full lg:w-[95%] mx-auto px-8 md:px-14 bg-white rounded-[20px] shadow-xl relative z-[10] text-center py-20">
          <span className="bg-[#D5F1F1] text-xs px-4 py-1 rounded-full uppercase tracking-widest text-gray-600 inline-block mb-6">
            Newsletter
          </span>
          <h2 className="text-3xl sm:text-6xl font-semibold text-[#1D2B3A] mb-10">
            Subscribe our Newsletter
          </h2>

          <form className="max-w-xl mx-auto flex items-center justify-between bg-[#ECFAFB] rounded-full overflow-hidden p-2">
            <input
              type="email"
              name="EMAIL"
              placeholder="Enter your email"
              className="flex-grow px-6 py-4 bg-transparent text-[#1D2B3A] outline-none placeholder:text-[#1D2B3A]/70"
              required
            />
            <button
              type="submit"
              className="bg-[#F2C94C] text-white transition-transform hover:scale-105 h-[50px] w-[50px] rounded-full flex items-center justify-center text-2xl"
            >
              <i class="ri-arrow-right-line"></i>
            </button>
          </form>
        </div>
      </section>
    </>
  );
};

export default Blog;
