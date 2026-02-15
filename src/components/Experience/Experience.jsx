import React from "react";
import { experience } from "../../constants";

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">EXPERIENCE</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          My professional journey and contributions to various organizations
        </p>
      </div>

      {/* Experience Timeline */}
      <div className="space-y-8">
        {experience.map((exp) => (
          <div
            key={exp.id}
            className="border border-white bg-gray-900 backdrop-blur-md rounded-2xl shadow-2xl p-6 md:p-8 hover:shadow-purple-500/50 transition-shadow duration-300"
          >
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {exp.role}
                </h3>
                <h4 className="text-lg text-purple-400 font-semibold">
                  {exp.company}
                </h4>
              </div>
              <div className="text-gray-400 text-sm mt-2 md:mt-0">
                <p>{exp.date}</p>
                <p className="text-right">{exp.location}</p>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-300 mb-4">{exp.desc}</p>

            {/* Responsibilities */}
            <ul className="list-disc list-inside space-y-2 mb-4">
              {exp.responsibilities.map((responsibility, index) => (
                <li key={index} className="text-gray-400 text-sm">
                  {responsibility}
                </li>
              ))}
            </ul>

            {/* Skills */}
            <div className="flex flex-wrap gap-2">
              {exp.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-[#251f38] text-xs font-semibold text-purple-500 rounded-full px-3 py-1"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
