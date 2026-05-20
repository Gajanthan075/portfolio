import { PROJECTS } from "../utils/data";
import ProjectCard from "../components/ProjectCard";
import { motion } from "framer-motion";
import { useRef, useState, useCallback } from "react";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";

const MyProjects = () => {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const amount = scrollRef.current.clientWidth * 0.7;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -amount : amount,
        behavior: "smooth",
      });
    }
  };

  const handleScroll = useCallback(() => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const scrollLeft = container.scrollLeft;
    const cardWidth = container.children[0]?.getBoundingClientRect().width + 24 || 400; // width + gap

    // Find the card closest to the center of the viewport
    const centerViewport = scrollLeft + container.clientWidth / 2;
    let closestIdx = 0;
    let closestDist = Infinity;

    for (let i = 0; i < PROJECTS.length; i++) {
      const child = container.children[i];
      if (!child) continue;
      const cardCenter = child.offsetLeft + child.getBoundingClientRect().width / 2;
      const dist = Math.abs(cardCenter - centerViewport);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = i;
      }
    }

    setActiveIndex(closestIdx);
  }, []);

  const scrollToCard = (index) => {
    if (scrollRef.current) {
      const child = scrollRef.current.children[index];
      if (child) {
        child.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
      }
    }
  };

  return (
    <section id="projects" className="bg-[#fffcfb] py-16 overflow-hidden">
      <div className="container mx-auto px-8">
        <div className="w-full lg:w-[60vw] mx-auto text-center mb-12">
          <h4 className="section-title text-[28px] md:text-[32px]">
            Featured Projects
          </h4>
          <p className="text-sm text-gray-600 mt-4 leading-6 max-w-2xl mx-auto">
            From concept to deployment — full-stack applications showcasing
            my technical expertise across modern frameworks and tools.
          </p>
        </div>
      </div>

      {/* Scroll buttons - absolute positioned */}
      <div className="relative px-8">
        <button
          onClick={() => scroll("left")}
          aria-label="Scroll projects left"
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-[#fce8d4] flex items-center justify-center text-gray-600 hover:text-[#F6A64F] hover:shadow-xl transition-all duration-200 hidden md:flex"
        >
          <MdChevronLeft className="text-xl" />
        </button>

        <button
          onClick={() => scroll("right")}
          aria-label="Scroll projects right"
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-[#fce8d4] flex items-center justify-center text-gray-600 hover:text-[#F6A64F] hover:shadow-xl transition-all duration-200 hidden md:flex"
        >
          <MdChevronRight className="text-xl" />
        </button>

        {/* Horizontal scroll container */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
        >
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex-shrink-0 w-[85vw] sm:w-[400px] md:w-[380px] lg:w-[400px] snap-start"
            >
              <ProjectCard
                title={project.title}
                description={project.description}
                features={project.features}
                tags={project.tags}
                github={project.github}
                index={index}
              />
            </motion.div>
          ))}

          {/* End fade hint */}
          <div className="flex-shrink-0 w-8 h-full" />
        </div>

        {/* Scroll indicator dots */}
        <div className="flex justify-center gap-2 mt-6">
          {PROJECTS.map((project, index) => (
            <button
              key={project.id}
              onClick={() => scrollToCard(index)}
              aria-label={`Go to project ${index + 1}: ${project.title}`}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? "bg-[#F6A64F] scale-125 shadow-sm"
                  : "bg-[#fce8d4] hover:bg-[#F6A64F]/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MyProjects;
