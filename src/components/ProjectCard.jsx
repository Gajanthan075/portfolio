import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const PROJECT_COLORS = [
  "from-emerald-400 to-teal-500",
  "from-violet-400 to-purple-500",
  "from-amber-400 to-orange-500",
  "from-rose-400 to-pink-500",
  "from-sky-400 to-blue-500",
];

const ProjectCard = ({ title, description, features, tags, github, index = 0 }) => {
  const gradient = PROJECT_COLORS[index % PROJECT_COLORS.length];
  const initial = title.charAt(0);

  return (
    <div className="h-full bg-white rounded-2xl border border-[#fce8d4] overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col">
      {/* Colored Accent Bar with Initial */}
      <div className={`h-2 bg-gradient-to-r ${gradient}`} />

      <div className="px-5 py-5 flex flex-col flex-1">
        {/* Title with Initial */}
        <div className="flex items-start gap-3 mb-3">
          <span
            className={`w-9 h-9 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center text-white text-sm font-bold flex-shrink-0 shadow-sm`}
          >
            {initial}
          </span>
          <h3 className="text-base font-semibold text-gray-800 leading-snug pt-0.5">
            {title}
          </h3>
        </div>

        {/* Description */}
        <p className="text-xs text-gray-500 leading-6 mb-3 line-clamp-3">
          {description}
        </p>

        {/* Features */}
        {features && features.length > 0 && (
          <div className="mb-3">
            <ul className="space-y-1">
              {features.map((feature, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
                  <span className="text-[#F6A64F] mt-1 flex-shrink-0">✦</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Spacer */}
        <div className="flex-1" />

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {tags.map((tag, tagIndex) => (
            <span
              key={tagIndex}
              className="text-[11px] text-[#b56141] bg-orange-50 border border-orange-100 px-2.5 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* GitHub Link */}
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#F6A64F] hover:text-[#ac573f] transition-colors duration-200 group"
          >
            <FaGithub className="text-sm" />
            <span>View on GitHub</span>
            <FaExternalLinkAlt className="text-[10px] group-hover:translate-x-0.5 transition-transform duration-200" />
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
