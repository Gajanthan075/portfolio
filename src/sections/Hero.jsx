import PROFILE_PIC from "../assets/images/profile.png";
import ICON_1 from "../assets/images/icon_1.png";
import ICON_2 from "../assets/images/icon_2.png";
import ICON_3 from "../assets/images/icon_3.png";
import ICON_4 from "../assets/images/icon_4.png";
import RESUME from "../assets/Gajanthan_Subramaniyam_cv.pdf";
import { HERO } from "../utils/data";
import { FaDownload } from "react-icons/fa";

const Hero = () => {
  return (
    <section id="hero" className="container mx-auto px-8 min-h-screen flex items-center">
      <div className="flex flex-col lg:flex-row gap-14 items-center justify-between w-full">
        <div className="order-2 lg:order-1 text-center lg:text-left mt-16 lg:mt-0">
          <h3 className="text-xl lg:text-2xl font-medium text-black">
            {HERO.greeting}
            <span className="block lg:inline bg-[linear-gradient(to_right,#f4a44f,#ac573f)] bg-clip-text text-transparent">
              {" "}{HERO.name}
            </span>
          </h3>
          <h1 className="w-full lg:w-[580px] text-3xl lg:text-4xl font-bold leading-[45px] lg:leading-[55px] mt-4">
            <span className="bg-[linear-gradient(to_right,#f4a44f,#ac573f)] bg-clip-text text-transparent">
              {HERO.title}
            </span>
          </h1>
          <p className="w-full lg:w-[540px] text-sm lg:text-base mt-5 leading-6 text-gray-800">
            {HERO.tagline}
          </p>
          <div className="flex justify-between lg:justify-start gap-4 md:gap-8 mt-8">
            <a
              href="#projects"
              className="flex-1 md:flex-none h-10 md:h-12 text-xs md:text-[14px] font-medium text-[#F6A64F] px-4 lg:px-10 rounded-[71px] border-2 border-[#F6A64F] transition-transform duration-300 ease-in-out transform hover:scale-105 hover:shadow-lg inline-flex items-center justify-center"
            >
              View My Work
            </a>
            <a
              href={RESUME}
              download="Gajanthan_Subramaniyam_CV.pdf"
              className="flex-1 md:flex-none h-10 md:h-12 text-xs md:text-[14px] font-medium text-white px-4 lg:px-10 rounded-[71px] bg-[linear-gradient(to_right,#f4a44f,#ac573f)] transition-transform duration-300 ease-in-out transform hover:scale-105 hover:shadow-lg inline-flex items-center justify-center gap-2"
            >
              <FaDownload className="text-xs" />
              Download Resume
            </a>
          </div>
        </div>
        <div className="w-[320px] md:w-[370px] h-[300px] md:h-[428px] bg-orange-100/50 rounded-3xl relative order-1 lg:order-2 overflow-visible">
          <img
            src={PROFILE_PIC}
            alt="Profile pic"
            className="w-full h-full object-cover rounded-3xl transition-transform duration-300 ease-in-out hover:scale-105 hover:rotate-[3deg]"
          />
          <img
            src={ICON_1}
            alt=""
            className="w-10 md:w-16 h-10 md:h-16 absolute -left-6 md:-left-10 bottom-16 md:bottom-20 transition-transform duration-300 ease-in-out hover:scale-110"
          />
          <img
            src={ICON_2}
            alt=""
            className="w-10 md:w-16 h-10 md:h-16 absolute left-5 bottom-8 md:bottom-10 transition-transform duration-300 ease-in-out hover:scale-110"
          />
          <img
            src={ICON_3}
            alt=""
            className="w-10 md:w-16 h-10 md:h-16 absolute left-[90px] md:left-[150px] -bottom-4 md:-bottom-6 transition-transform duration-300 ease-in-out hover:scale-110"
          />
          <img
            src={ICON_4}
            alt=""
            className="w-10 md:w-16 h-10 md:h-16 absolute left-[170px] md:left-[255px] -bottom-7 md:-bottom-10 transition-transform duration-300 ease-in-out hover:scale-110"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
