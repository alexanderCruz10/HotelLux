import CountUp from "react-countup";
import authorImg from "../../assets/faces-4.jpg";
import signatureImg from "../../assets/signature.png";

import heroImg from "../../assets/about-2.png";
import { Link } from "react-router";

import sectionElement from "../../assets/section-element.png";
import Element1 from "../../assets/element-1.png";
import Element2 from "../../assets/element-2.png";
import Element3 from "../../assets/element-3.png";

const About = () => {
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
          <h1 className="text-7xl font-semibold">
            We are the largest <br /> central hotel
          </h1>
          <div className="mt-10 bg-[#D5F1F1] w-[250px] p-2 text-xl rounded">
            <Link to="/">Home</Link> &nbsp; / &nbsp;{" "}
            <span className="text-gray-500">About </span>
          </div>
        </div>
      </div>

      <section className="bg-[#F9FEFE] py-[80px] px-[5%] w-full pb-0">
        <div className="w-full p-[100px]  bg-white rounded-[20px] shadow-2xl relative z-[10]">
          <div className=" mx-auto">
            {/* Heading */}
            <div className="mb-12">
              <span className="bg-[#D5F1F1] text-xs px-4 py-1 rounded-full uppercase tracking-widest text-gray-600">
                About Us
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold mt-4 text-[#1D2B3A]">
                Story about us
              </h2>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 text-[#1D2B3A] leading-relaxed text-[15px]">
              <div>
                <p className="mb-5 text-gray-700">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Felis donec et odio pellentesque. Nisi est sit amet facilisis
                  magna. Semper feugiat nibh sed pulvinar. Id leo in vitae
                  turpis massa sed elementum tempus. Eget est lorem ipsum dolor.
                  Bibendum enim facilisis gravida neque. Nibh ipsum consequat
                  nisl vel. Luctus venenatis lectus magna fringilla urna
                  porttitor rhoncus dolor.
                </p>
                <p className="mb-5 text-gray-700">
                  Fermentum dui faucibus in ornare quam viverra. Mi quis
                  hendrerit dolor magna eget est. Nunc faucibus a pellentesque
                  sit amet. Donec pretium vulputate sapien nec sagittis aliquam.
                  Ullamcorper sit amet risus nullam eget. Nulla aliquet
                  porttitor lacus luctus accumsan tortor.
                </p>
                <p className="mb-5 text-gray-700">
                  Vestibulum lectus mauris ultrices eros. Pharetra massa
                  ultricies mi quis hendrerit dolor magna eget. Sit amet nisl
                  purus in mollis nunc sed. Aenean euismod elementum nisi quis
                  eleifend.
                </p>
              </div>

              {/* Right Column */}
              <div>
                <p className="mb-5 text-gray-700">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Felis donec et odio pellentesque. Nisi est sit amet facilisis
                  magna. Semper feugiat nibh sed pulvinar. Id leo in vitae
                  turpis massa sed elementum tempus. Eget est lorem ipsum dolor.
                  Bibendum enim facilisis gravida neque.
                </p>
                <p className="mb-5 text-gray-700">
                  Nibh ipsum consequat nisl vel. Fermentum dui faucibus in
                  ornare quam viverra.
                </p>
                <p className="mb-8 text-gray-700">
                  Sollicitudin ac. Pellentesque elit eget gravida cum sociis. In
                  fermentum et sollicitudin ac. Leo integer malesuada nunc vel
                  risus commodo viverra maecenas.
                </p>

                {/* Author Info + Signature Inline */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-8">
                  <div className="flex items-center gap-4">
                    <img
                      src={authorImg}
                      alt="Emma Miller"
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-[#1D2B3A]">
                        Emma Miller
                      </h4>
                      <span className="text-sm text-gray-500">
                        Hotel Administrator
                      </span>
                    </div>
                  </div>

                  {/* Signature */}
                  <img
                    src={signatureImg}
                    alt="Signature"
                    className="w-32 object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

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

      <section className="bg-[#F9FEFE] py-[50px] w-full  pt-0">
        <div className="w-full lg:w-[95%] mx-auto py-16 px-6 bg-white rounded-[20px] shadow-2xl relative z-[10]">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-10 text-center">
            {/* Card 1 */}
            <div>
              <h3 className="text-3xl sm:text-4xl font-bold text-[#1D2B3A] mb-2">
                <CountUp end={1244} duration={2.5} />{" "}
                <span className="text-[#ECB934]">+</span>
              </h3>
              <p className="uppercase text-xs tracking-widest text-gray-600">
                Visitors Monthly
              </p>
            </div>

            {/* Card 2 */}
            <div>
              <h3 className="text-3xl sm:text-4xl font-bold text-[#1D2B3A] mb-2">
                <CountUp end={24} duration={2.5} />{" "}
                <span className="text-[#ECB934]">+</span>
              </h3>
              <p className="uppercase text-xs tracking-widest text-gray-600">
                Visitors Montly
              </p>
            </div>

            {/* Card 3 */}
            <div>
              <h3 className="text-3xl sm:text-4xl font-bold text-[#1D2B3A] mb-2">
                <CountUp end={44} duration={2.5} />{" "}
                <span className="text-[#ECB934]">+</span>
              </h3>
              <p className="uppercase text-xs tracking-widest text-gray-600">
                Visitors Monthly
              </p>
            </div>

            {/* Card 4 */}
            <div>
              <h3 className="text-3xl sm:text-4xl font-bold text-[#1D2B3A] mb-2">
                <CountUp end={12} duration={2.5} />{" "}
                <span className="text-[#ECB934]">+</span>
              </h3>
              <p className="uppercase text-xs tracking-widest text-gray-600">
                Visitors Monthly
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
