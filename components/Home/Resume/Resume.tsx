import React from "react";
import ResumeCard from "./ResumeCard";
import { FaReact, FaRobot } from "react-icons/fa";
import { BiBadge } from "react-icons/bi";
import { BsDatabase } from "react-icons/bs";

const About = () => {
  return (
    <div id="about" className="pt-20 pb-16">
      <div className="w-[90%] sm:w-[70%] mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-white text-center">
          About <span className="text-cyan-200">Me</span>
        </h1>

        <div className="mt-8 text-center max-w-3xl mx-auto mb-12">
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
            I’m a Computer Science student at J.C. Bose University (YMCA) specializing in Data Science. 
            I bridge the gap between robust full-stack web development and modern AI—building 
            scalable applications with the MERN stack, optimizing complex algorithms, and actively 
            exploring Generative and Agentic AI systems.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <ResumeCard
            Icon={BiBadge}
            role="Academic Background"
            description="Pursuing a B.Tech in CS with a Data Science focus. Core coursework includes Machine Learning, AI, Algorithms, and Database Systems."
          />
          <ResumeCard
            Icon={FaReact}
            role="Full-Stack Engineering"
            description="Building production-ready applications with modern technology stacks like React, Next.js, Node.js, and MongoDB."
          />
          <ResumeCard
            Icon={BsDatabase}
            role="Algorithms & DSA Focus"
            description="Engineered graph visualization tools utilizing Dijkstra’s and A* shortest path algorithms for high-performance route optimization."
          />
          <ResumeCard
            Icon={FaRobot}
            role="Generative & Agentic AI"
            description="Deepening expertise in Generative AI architectures, LLM integrations, and building autonomous Agentic workflows for smart applications."
          />
        </div>
      </div>
    </div>
  );
};

export default About;