import { SKILL_CATEGORIES } from "../utils/data";
import SkillCard from "../components/SkillCard";
import { motion } from "framer-motion";

const TechnicalProficiency = () => {
  return (
    <section id="skills" className="bg-[#fffcfb] py-16">
      <div className="container mx-auto px-8">
        <div className="w-full lg:w-[60vw] mx-auto text-center mb-12">
          <h4 className="section-title text-[28px] md:text-[32px]">
            Technical Proficiency
          </h4>
          <p className="text-sm text-gray-600 mt-4 leading-6 max-w-2xl mx-auto">
            A versatile developer with hands-on expertise across modern
            technologies, frameworks, and tools — from programming languages to
            machine learning concepts.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_CATEGORIES.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <SkillCard
                category={category.category}
                icon={category.icon}
                skills={category.skills}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnicalProficiency;
