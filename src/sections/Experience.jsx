import { EXPERIENCE } from "../utils/data";
import { motion } from "framer-motion";
import { BsBriefcaseFill } from "react-icons/bs";

const Experience = () => {
  return (
    <section id="experience" className="bg-[#fffcfb] py-16">
      <div className="container mx-auto px-8">
        <div className="w-full lg:w-[60vw] mx-auto text-center mb-14">
          <h4 className="section-title text-[28px] md:text-[32px]">
            Experience
          </h4>
          <p className="text-sm text-gray-600 mt-4 leading-6 max-w-2xl mx-auto">
            Professional experience building real-world applications with modern
            technologies.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {EXPERIENCE.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative pl-10 pb-12 last:pb-0"
            >
              {/* Timeline Line */}
              <div className="absolute left-[17px] top-10 bottom-0 w-[2px] bg-gradient-to-b from-[#F6A64F] to-[#ac573f]/30 last:hidden" />

              {/* Timeline Dot */}
              <div className="absolute left-0 top-1 w-[36px] h-[36px] rounded-full bg-gradient-to-br from-[#F6A64F] to-[#ac573f] flex items-center justify-center shadow-md z-10">
                <BsBriefcaseFill className="text-white text-sm" />
              </div>

              {/* Card */}
              <div className="bg-white rounded-2xl border border-[#fce8d4] p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-1">
                  <h3 className="text-base font-semibold text-gray-800">
                    {exp.role}
                  </h3>
                  <span className="text-xs font-medium text-[#b56141] bg-orange-50 border border-orange-100 px-3 py-1 rounded-full whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>

                {/* Company & Location */}
                <div className="flex items-center gap-2 mt-1 mb-4">
                  <span className="text-sm font-medium text-[#F6A64F]">
                    {exp.company}
                  </span>
                  <span className="text-gray-300">•</span>
                  <span className="text-xs text-gray-500">{exp.location}</span>
                </div>

                {/* Highlights */}
                <ul className="space-y-2.5">
                  {exp.highlights.map((highlight, i) => (
                    <li key={i} className="flex gap-3 text-sm text-gray-600 leading-6">
                      <span className="text-[#F6A64F] mt-1.5 flex-shrink-0">
                        <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor">
                          <circle cx="4" cy="4" r="4" />
                        </svg>
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
