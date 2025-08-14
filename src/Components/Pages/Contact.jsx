import sectionElement from "../../assets/section-element.png";
import Element1 from "../../assets/element-1.png";
import Element2 from "../../assets/element-2.png";
import Element3 from "../../assets/element-3.png";
import { Link } from "react-router";

const Contact = () => {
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
          <h1 className="text-7xl font-semibold">Get In Touch!</h1>
          <div className="mt-10 bg-[#D5F1F1] w-[250px] p-2 text-xl rounded">
            <Link to="/">Home</Link> &nbsp; / &nbsp;{" "}
            <span className="text-gray-500">Contact </span>
          </div>
        </div>
      </div>

      <section className="bg-[#F9FEFE] py-[100px] w-full px-[100px]">
        <div className="w-full px-[5%] bg-white rounded-[20px] border border-gray-300 shadow-xl relative z-[10] py-20">
          <form className="space-y-6">
            {/* Row 1: First Name + Last Name */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* First Name */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold uppercase text-[#1D2B3A]">
                  First Name
                </label>
                <div className="flex items-center bg-[#F0FBFD] border border-[#d0e7ea] rounded-lg px-4 py-3 focus-within:ring-2 focus-within:ring-[#10B4D1] transition-all duration-200">
                  <input
                    type="text"
                    placeholder="Enter your first name"
                    className="w-full bg-transparent outline-none text-[#1D2B3A] placeholder:text-[#1D2B3A]/60"
                    required
                  />
                  <i className="ri-user-line text-[#10B4D1] text-xl ml-2 animate-pulse"></i>
                </div>
              </div>

              {/* Last Name */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold uppercase text-[#1D2B3A]">
                  Last Name
                </label>
                <div className="flex items-center bg-[#F0FBFD] border border-[#d0e7ea] rounded-lg px-4 py-3 focus-within:ring-2 focus-within:ring-[#10B4D1] transition-all duration-200">
                  <input
                    type="text"
                    placeholder="Enter your last name"
                    className="w-full bg-transparent outline-none text-[#1D2B3A] placeholder:text-[#1D2B3A]/60"
                    required
                  />
                  <i className="ri-user-smile-line text-[#10B4D1] text-xl ml-2 animate-pulse"></i>
                </div>
              </div>
            </div>

            {/* Row 2: Email + Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Email */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold uppercase text-[#1D2B3A]">
                  Email
                </label>
                <div className="flex items-center bg-[#F0FBFD] border border-[#d0e7ea] rounded-lg px-4 py-3 focus-within:ring-2 focus-within:ring-[#10B4D1] transition-all duration-200">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full bg-transparent outline-none text-[#1D2B3A] placeholder:text-[#1D2B3A]/60"
                    required
                  />
                  <i className="ri-mail-line text-[#10B4D1] text-xl ml-2 animate-pulse"></i>
                </div>
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold uppercase text-[#1D2B3A]">
                  Phone
                </label>
                <div className="flex items-center bg-[#F0FBFD] border border-[#d0e7ea] rounded-lg px-4 py-3 focus-within:ring-2 focus-within:ring-[#10B4D1] transition-all duration-200">
                  <input
                    type="tel"
                    placeholder="Enter your phone number"
                    className="w-full bg-transparent outline-none text-[#1D2B3A] placeholder:text-[#1D2B3A]/60"
                    required
                  />
                  <i className="ri-phone-line text-[#10B4D1] text-xl ml-2 animate-pulse"></i>
                </div>
              </div>
            </div>

            {/* Message Field */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold uppercase text-[#1D2B3A]">
                Message
              </label>
              <textarea
                rows="6"
                placeholder="Your message..."
                className="w-full bg-[#F0FBFD] border border-[#d0e7ea] rounded-lg px-4 py-3 resize-none outline-none text-[#1D2B3A] placeholder:text-[#1D2B3A]/60 focus:ring-2 focus:ring-[#10B4D1] transition-all duration-200"
                required
              ></textarea>
            </div>

            {/* Button and Note */}
            <div className="flex flex-col md:flex-row justify-between items-center mt-4">
              <p className="text-sm text-[#1D2B3A]/80 italic mb-4 md:mb-0">
                *We promise not to disclose your personal information to third
                parties.
              </p>
              <button
                type="submit"
                className="bg-[#F2C94C] hover:bg-[#e6b326] text-white px-10 py-3 rounded-full font-semibold tracking-widest hover:scale-105 transition-transform duration-300"
              >
                SEND
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="w-full bg-gradient-to-br from-[#e0f7fa] via-[#f3fcfd] to-[#e0f7fa] px-[8%] lg:px-[12%] py-[100px]">
        <div className="mx-auto flex flex-col gap-16">
          {/* Contact Info Cards with animation */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Phone */}
            <div className="backdrop-blur-md bg-white/70 shadow-xl rounded-[20px] p-8 flex flex-col items-start gap-4 transition-all">
              <div className="bg-[#E8FAFC] text-[#10B4D1] h-[60px] w-[60px] rounded-full flex items-center justify-center text-3xl">
                <i className="ri-phone-line"></i>
              </div>
              <h4 className="text-[#1D2B3A] font-bold text-xl">
                +1 (123) 456-7890
              </h4>
              <p className="text-base text-[#1D2B3A]/70">
                Call us anytime. We are available 24/7
              </p>
            </div>

            {/* Email */}
            <div className="backdrop-blur-md bg-white/70 shadow-xl rounded-[20px] p-8 flex flex-col items-start gap-4 transition-all">
              <div className="bg-[#E8FAFC] text-[#10B4D1] h-[60px] w-[60px] rounded-full flex items-center justify-center text-3xl">
                <i className="ri-mail-line"></i>
              </div>
              <h4 className="text-[#1D2B3A] font-bold text-xl">
                cruz.hotel@mail.com
              </h4>
              <p className="text-base text-[#1D2B3A]/70">
                Write to us. We respond quickly
              </p>
            </div>

            {/* Address */}
            <div className="backdrop-blur-md bg-white/70 shadow-xl rounded-[20px] p-8 flex flex-col items-start gap-4 transition-all">
              <div className="bg-[#E8FAFC] text-[#10B4D1] h-[60px] w-[60px] rounded-full flex items-center justify-center text-3xl">
                <i className="ri-map-pin-line"></i>
              </div>
              <h4 className="text-[#1D2B3A] font-bold text-xl">
                100 city center drive, Mississauga, ON 
              </h4>
              <p className="text-base text-[#1D2B3A]/70">
                We invite you to visit us
              </p>
            </div>
          </div>

          {/* Map */}
          <div className="rounded-[20px] overflow-hidden shadow-xl">
            <iframe
              title="Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d184881.80701164246!2d-79.79051557187502!3d43.6111588590593!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b47149e001f97%3A0xf50b13c4cabe7fbc!2sSquare%20One%20Shopping%20Centre!5e0!3m2!1sen!2sca!4v1755149984037!5m2!1sen!2sca"
              width="100%"
              height="600"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Contact Form */}
        </div>
      </section>
    </>
  );
};

export default Contact;
