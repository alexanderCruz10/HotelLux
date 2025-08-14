import heroImg from "../../assets/about-2.png";
import { Link } from "react-router";

import sectionElement from "../../assets/section-element.png";
import Element1 from "../../assets/element-1.png";
import Element2 from "../../assets/element-2.png";
import Element3 from "../../assets/element-3.png";

import service1 from "../../assets/services-1.jpg";
import service2 from "../../assets/services-2.jpg";
import service3 from "../../assets/services-3.jpg";
import service4 from "../../assets/services-4.jpg";

import feature1 from "../../assets/feature-icon-1.svg";
import feature2 from "../../assets/feature-icon-2.svg";
import feature3 from "../../assets/feature-icon-3.svg";
import feature4 from "../../assets/feature-icon-4.svg";
import feature5 from "../../assets/feature-icon-5.svg";
import feature6 from "../../assets/feature-icon-6.svg";

const Services = () => {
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
          <h1 className="text-7xl font-semibold">Our Services</h1>
          <div className="mt-10 bg-[#D5F1F1] w-[250px] p-2 text-xl rounded">
            <Link to="/">Home</Link> &nbsp; / &nbsp;{" "}
            <span className="text-gray-500">Services </span>
          </div>
        </div>
      </div>

      <div className="service bg-[#F3FDFD] w-full lg:px-[12%] px-[8%] py-[150px] flex flex-col items-center justify-center gap-20">
        <div className="section-title text-center w-full space-y-4">
          <span className="bg-[#D5F1F1] rounded-full px-5 py-2 font-bricolage tracking-wider text-sm uppercase">
            Our Services
          </span>
          <h1 className="text-5xl font-semibold ">
            Discover the touch of nature
          </h1>
        </div>
        <div className="service-wrapper grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6 lg:gap-10 w-full">
          <div className="service-item relative rounded-lg overflow-hidden">
            <img
              src={service1}
              alt="service-image"
              className="w-full h-[250px] object-cover rounded-lg"
            />
            <span className="absolute bottom-5 left-1/2 transform -translate-x-1/2 bg-white text-center rounded-full py-1 text-sm font-medium text-[#204f5e] tracking-widest uppercase w-[90%] max-w-[250px]">
              Surfing
            </span>
          </div>

          <div className="service-item relative rounded-lg overflow-hidden">
            <img
              src={service2}
              alt="service-image"
              className="w-full h-[250px] object-cover rounded-lg"
            />
            <span className="absolute bottom-5 left-1/2 transform -translate-x-1/2 bg-white text-center rounded-full py-1 text-sm font-medium text-[#204f5e] tracking-widest uppercase w-[90%] max-w-[250px]">
              Beach vacation
            </span>
          </div>

          <div className="service-item relative rounded-lg overflow-hidden">
            <img
              src={service3}
              alt="service-image"
              className="w-full h-[250px] object-cover rounded-lg"
            />
            <span className="absolute bottom-5 left-1/2 transform -translate-x-1/2 bg-white text-center rounded-full py-1 text-sm font-medium text-[#204f5e] tracking-widest uppercase w-[90%] max-w-[250px]">
              Beach restaurant
            </span>
          </div>

          <div className="service-item relative rounded-lg overflow-hidden">
            <img
              src={service4}
              alt="service-image"
              className="w-full h-[250px] object-cover rounded-lg"
            />
            <span className="absolute bottom-5 left-1/2 transform -translate-x-1/2 bg-white text-center rounded-full py-1 text-sm font-medium text-[#204f5e] tracking-widest uppercase w-[90%] max-w-[250px]">
              Swimming pools
            </span>
          </div>
        </div>
        <div className="service-bottom mt-20 w-full flex lg:flex-row flex-col justify-between items-center gap-5">
          <p className="lg:w-1/2">
            Accusantium doloremque laudantium, totam rem aperiam eaque ipsa,
            quae ab illo inventore veritatis et quasi architecto beatae vitae
            dicta sunt, explicabo.
          </p>
          <button className="w-[200px] tracking-[2px] h-[60px] bg-[#ECB934] transition hover:bg-[#ffca44] rounded-full text-white uppercase">
            Read More
          </button>
        </div>
      </div>

      <div className="features bg-[#F3FDFD] w-full lg:px-[12%] px-[8%] py-[150px] flex flex-col items-center justify-center gap-20 z-[999] relative overflow-hidden">
        <div className="section-title text-center w-full space-y-4 relative z-[9]">
          <span className="bg-[#D5F1F1] rounded-full px-5 py-2 font-bricolage tracking-wider text-sm uppercase">
            Features
          </span>
          <h1 className="text-2xl sm:text-5xl font-semibold w-full xl:w-[50%] mx-auto leading-tight">
            Features that will make your vacation unforgettable
          </h1>
        </div>
        <div className="features-wrapper grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-10 z-[9]">
          <div
            className="features-item bg-white rounded-xl py-14 px-5"
            style={{ boxShadow: "0 4px 20px rgba(32,79,94,.05)" }}
          >
            <img
              src={feature1}
              className="bg-[#eafbfb] text-[#23bcec] h-[80px] w-[80px] py-5 px-5 rounded-lg"
              alt="feature-image"
            />
            <h3 className="mt-12 xxl:text-3xl text-2xl mb-4 font-semibold">
              Beachfront Location
            </h3>
            <p className="font-light">
              Our hotel is situated right on the beach, offering stunning ocean
              views and immediate access to the sandy shores.
            </p>
          </div>

          <div
            className="features-item bg-white rounded-xl py-14 px-5"
            style={{ boxShadow: "0 4px 20px rgba(32,79,94,.05)" }}
          >
            <img
              src={feature2}
              className="bg-[#eafbfb] text-[#23bcec]  h-[80px] w-[80px] py-5 px-5 rounded-lg"
              alt="feature-image"
            />
            <h3 className="mt-12 xxl:text-3xl text-2xl mb-4 font-semibold">
              Luxury Accommodations
            </h3>
            <p className="font-light">
              Experience comfort and style in our well-appointed rooms and
              suites, designed for a relaxing stay.
            </p>
          </div>

          <div
            className="features-item bg-white rounded-xl py-14 px-5"
            style={{ boxShadow: "0 4px 20px rgba(32,79,94,.05)" }}
          >
            <img
              src={feature3}
              className="bg-[#eafbfb] text-[#23bcec] h-[80px] w-[80px] py-5 px-5 rounded-lg"
              alt="feature-image"
            />
            <h3 className="mt-12 xxl:text-3xl text-2xl mb-4 font-semibold">
              On-Site Dining
            </h3>
            <p className="font-light">
              Enjoy a variety of culinary delights at our on-site restaurants,
              catering to different tastes and preferences.
            </p>
          </div>

          <div
            className="features-item bg-white rounded-xl py-14 px-5"
            style={{ boxShadow: "0 4px 20px rgba(32,79,94,.05)" }}
          >
            <img
              src={feature4}
              className="bg-[#eafbfb] text-[#23bcec] h-[80px] w-[80px] py-5 px-5 rounded-lg"
              alt="feature-image"
            />
            <h3 className="mt-12 xxl:text-3xl text-2xl mb-4 font-semibold">
              Recreational Facilities
            </h3>
            <p className="font-light">
              Our hotel offers a range of recreational activities, including
              water sports, swimming pools, and fitness centers.
            </p>
          </div>

          <div
            className="features-item bg-white rounded-xl py-14 px-5"
            style={{ boxShadow: "0 4px 20px rgba(32,79,94,.05)" }}
          >
            <img
              src={feature5}
              className="bg-[#eafbfb] text-[#23bcec] h-[80px] w-[80px] py-5 px-5 rounded-lg"
              alt="feature-image"
            />
            <h3 className="mt-12 xxl:text-3xl text-2xl mb-4 font-semibold">
              Spa and Wellness Services
            </h3>
            <p className="font-light">
              Unwind and rejuvenate at our spa, where you can indulge in
              massages and treatments for ultimate relaxation.
            </p>
          </div>

          <div
            className="features-item bg-white rounded-xl py-14 px-5"
            style={{ boxShadow: "0 4px 20px rgba(32,79,94,.05)" }}
          >
            <img
              src={feature6}
              className="bg-[#eafbfb] text-[#23bcec] h-[80px] w-[80px] py-5 px-5 rounded-lg"
              alt="feature-image"
            />
            <h3 className="mt-12 xxl:text-3xl text-2xl mb-4 font-semibold">
              Surfing Lessons
            </h3>
            <p className="font-light">
              Our hotel offers surfing lessons and equipment rentals, allowing
              guests of all levels to enjoy the thrill of riding the waves.
            </p>
          </div>
        </div>
      </div>

      <section className="bg-[#F3FDFD] w-full px-[8%] lg:px-[12%] py-[100px] overflow-hidden pb-0">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <div className="flex justify-center lg:justify-start relative">
            <img
              src={heroImg}
              alt="Travel Girl"
              className="w-full max-w-md object-contain"
            />
          </div>

          {/* Right: Text Content */}
          <div className="text-[#1D2B3A] text-center lg:text-left">
            <span className="bg-[#D5F1F1] text-xs px-4 py-1 rounded-full uppercase tracking-widest text-gray-600 inline-block mb-4">
              About Us
            </span>

            <h2 className="text-3xl sm:text-4xl font-semibold mb-6">
              Discover the <br />{" "}
              <span className="text-[#1D2B3A]">touch of nature</span>
            </h2>

            <p className="text-gray-600 text-[15px] mb-4">
              Accusantium doloremque laudantium, totam rem aperiam beatae vitae
              dicta sunt, explicabo ullamco laboris nisi ut aliquip ex.
            </p>

            <p className="text-gray-600 text-[15px] mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
              <button className="bg-[#ECB934] hover:bg-[#d6a523] text-white font-semibold px-6 py-3 rounded-full transition flex items-center gap-2">
                <i className="ri-mail-line"></i> READ MORE
              </button>
              <a
                href="#"
                className="font-semibold text-[#1D2B3A] inline-flex items-center group"
              >
                BOOK NOW
                <span className="ml-1 group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
