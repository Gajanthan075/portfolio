const SkillCard = ({ category, icon: CategoryIcon, skills }) => {
  return (
    <div className="bg-white rounded-2xl border border-[#fce8d4] p-5 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 flex items-center justify-center bg-gradient-to-b from-[#fdeddd] to-[#ffffff] rounded-[10px]">
          <CategoryIcon className="w-5 h-5 text-[#F6A64F]" />
        </div>
        <h3 className="text-base font-semibold text-gray-800">{category}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="inline-flex items-center gap-1.5 text-xs text-[#b56141] bg-orange-50 border border-orange-100 px-3 py-1.5 rounded-full hover:bg-orange-100 transition-colors duration-200"
          >
            <skill.icon className="w-3.5 h-3.5" />
            {skill.name}
          </span>
        ))}
      </div>
    </div>
  );
};

export default SkillCard;
