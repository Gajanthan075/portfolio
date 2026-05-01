import { useState } from "react";
import { SKILL_TABS, SKILLS } from "../utils/data";
import Tabs from "../components/Tabs";
import SkillCard from "../components/SkillCard";
import { motion } from "framer-motion";

const TechnicalProefficiency = () => {
  const [tabData, setTabData] = useState(SKILLS);
  const [activeTab, SetActiveTab] = useState("all");

  const handleTabvalueChange = (value) => {
    if (value == "all") {
      setTabData(SKILLS);
      SetActiveTab("all");
      return;
    }

    const updatedList = SKILLS.filter((skill) => skill.type === value);
    setTabData(updatedList);
    SetActiveTab(value);
  };
  return (
    <section id="skills" className="bg-[#fffcfb] mt20">
      <div className="container mx-auto p-20 ">
        <div className="w-full lg:w-[60vw] mx-auto">
          <h4 className="section-title">Technical Proficiency</h4>
          <p className="text-sm text-center mt-4 leading-6">
            A versatile developer with hands-on expertise in modern
            technologies, tools, and frameworks, dedicated to building
            effficient, scalable, and user-centric solutions.
          </p>
        </div>
        <Tabs
          tabList={SKILL_TABS}
          activeTab={activeTab}
          onChange={handleTabvalueChange}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mih-h-[430px]">
          {tabData.map((skill, index) => (
            <motion.div
              key={skill.id}
              initial={{ opcaity: 0, y: 20 }}
              animate={{ opcaity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <SkillCard
                icon={<skill.icon className="w-6 h-6 text-[#F6A64F]" />}
                skillName={skill.skill}
                description={skill.description}
                progress={skill.progress}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnicalProefficiency;
