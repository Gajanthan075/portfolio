import PROFILE_PIC from "../assets/images/profile.png";
import { ABOUT_ME } from "../utils/data";

const AboutMe = () => {
  return (
    <section id="about" className="container mx-auto px-8 py-16">
      <h4 className="block lg:hidden section-title text-left mb-12">
        About Me
      </h4>
      <div className="flex flex-col lg:flex-row gap-16 items-center justify-between">
        <div className="w-[300px] md:w-[370px] h-[380px] md:h-[428px] bg-orange-100/50 rounded-3xl overflow-hidden flex-shrink-0">
          <img
            src={PROFILE_PIC}
            alt="Subramaniyam Gajanthan"
            className="w-full h-full object-cover rounded-3xl transition-transform duration-300 ease-in-out hover:scale-105 hover:rotate-[3deg]"
          />
        </div>
        <div className="flex-1">
          <h4 className="hidden lg:block section-title text-left">About Me</h4>
          <div className="mt-6 space-y-4">
            <p className="text-sm text-justify leading-7 text-gray-800">
              {ABOUT_ME.content}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              <div className="flex items-center gap-3 bg-orange-50 rounded-xl border border-orange-100 px-4 py-3">
                <span className="text-[#F6A64F] text-lg" aria-hidden="true">📧</span>
                <span className="text-sm text-[#b56141]">{ABOUT_ME.email}</span>
              </div>
              <div className="flex items-center gap-3 bg-orange-50 rounded-xl border border-orange-100 px-4 py-3">
                <span className="text-[#F6A64F] text-lg" aria-hidden="true">📞</span>
                <span className="text-sm text-[#b56141]">{ABOUT_ME.phone}</span>
              </div>
            </div>
          </div>
          <div className="flex gap-4 mt-8">
            {ABOUT_ME.socialLinks.map((item) => (
              <a
                key={item.id}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer group"
                aria-label={`${item.name || "Social"} (opens in new tab)`}
              >
                <item.icon className="text-2xl text-[#b56141] transition-all duration-300 group-hover:rotate-12 group-hover:scale-110 group-hover:translate-y-[-2px] group-hover:text-[#F6A64F]" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
