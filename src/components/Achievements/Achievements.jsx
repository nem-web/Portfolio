import React from "react";
import { achievements } from "../../constants";

const Achievements = () => {
  return (
    <section
      id="achievements"
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans bg-skills-gradient clip-path-custom-3"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">ACHIEVEMENTS & HONORS</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          Recognition and accomplishments in competitive programming and leadership
        </p>
      </div>

      {/* Achievements Grid */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {achievements.map((achievement) => (
          <div
            key={achievement.id}
            className="border border-white bg-gray-900 backdrop-blur-md rounded-2xl shadow-2xl p-6 hover:shadow-purple-500/50 hover:-translate-y-2 transition-all duration-300"
          >
            {/* Icon */}
            <div className="text-5xl mb-4 text-center">{achievement.icon}</div>
            
            {/* Title */}
            <h3 className="text-xl font-bold text-white mb-3 text-center">
              {achievement.title}
            </h3>
            
            {/* Description */}
            <p className="text-gray-400 text-sm text-center">
              {achievement.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
