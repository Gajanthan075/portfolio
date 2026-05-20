import { RESEARCH_PROJECT } from "../utils/data";
import { motion } from "framer-motion";
import { BiBookOpen } from "react-icons/bi";
import { MdOutlineScience } from "react-icons/md";
import { FaAward, FaExternalLinkAlt } from "react-icons/fa";

const ResearchProjects = () => {
  const { title, type, period, description, achievements, tools, publicationLink } = RESEARCH_PROJECT;

  return (
    <section id="research" className="bg-[#fffcfb] py-16">
      <div className="container mx-auto px-8">
        <div className="w-full lg:w-[60vw] mx-auto text-center mb-14">
          <h4 className="section-title text-[28px] md:text-[32px]">
            Featured Research
          </h4>
          <p className="text-sm text-gray-600 mt-4 leading-6 max-w-2xl mx-auto">
            Research work at the intersection of machine learning and remote
            sensing for environmental applications.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-white rounded-2xl border border-[#fce8d4] overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            {/* Top accent bar */}
            <div className="h-2 bg-gradient-to-r from-[#F6A64F] to-[#ac573f]" />

            <div className="p-6 md:p-8">
              {/* Header */}
              <div className="flex items-start gap-4 mb-5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#F6A64F] to-[#ac573f] flex items-center justify-center flex-shrink-0 shadow-md">
                  <MdOutlineScience className="text-white text-xl" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg md:text-xl font-semibold text-gray-800 leading-snug">
                    {title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 mt-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#b56141] bg-orange-50 border border-orange-100 px-3 py-1 rounded-full">
                      <BiBookOpen />
                      {type}
                    </span>
                    <span className="text-xs text-gray-500">{period}</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-gray-600 leading-7 mb-6 bg-orange-50/50 rounded-xl p-4 border border-orange-50">
                {description}
              </p>

              {/* Key Achievements */}
              <div className="mb-6">
                <h4 className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                  <FaAward className="text-[#F6A64F]" />
                  Key Achievements
                </h4>
                <ul className="space-y-2.5">
                  {achievements.map((item, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-sm text-gray-600 leading-6"
                    >
                      <span className="text-[#F6A64F] mt-1.5 flex-shrink-0">
                        <svg
                          width="8"
                          height="8"
                          viewBox="0 0 8 8"
                          fill="currentColor"
                        >
                          <circle cx="4" cy="4" r="4" />
                        </svg>
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tools */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">
                  Tools Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {tools.map((tool, i) => (
                    <span
                      key={i}
                      className="text-xs text-[#b56141] bg-orange-50 border border-orange-100 px-3 py-1.5 rounded-full hover:bg-orange-100 transition-colors duration-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Publication Link */}
              <div className="border-t border-[#fce8d4] pt-4 mt-2">
                <div className="inline-flex items-center gap-2 text-sm font-medium text-[#F6A64F] group cursor-default">
                  <FaExternalLinkAlt className="text-xs" />
                  <span>{publicationLink}</span>
                  <span className="text-xs">→</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ResearchProjects;
