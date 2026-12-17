import { useGSAP } from "@gsap/react";
import gsap from "gsap/all";
import React from "react";

const educationData = [
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "Dawood University, Karachi",
    period: "2024 - 2028",
  },
  {
    degree: "Intermediate (Computer Science)",
    institution: "Forman College, Karachi",
    period: "2022 - 2024",
  },
  {
    degree: "High School",
    institution: "The Educators, Karachi",
    period: "2010 - 2022",
  },
];

const Education = () => {
  useGSAP(() => {
    gsap.from("#edu-head", {
      scrollTrigger: {
        trigger: "#edu-head",
        start: "top 90%",
        once: true,
      },
      yPercent: 100,
      opacity: 0,
      duration: 1.2,
      ease: "expo.out",
    });

    gsap.from(".edu-row", {
      scrollTrigger: {
        trigger: "#edu-list",
        start: "top 90%",
        once: true,
      },
      yPercent: 25,
      opacity: 0,
      duration: 0.9,
      stagger: 0.1,
      ease: "power2.out",
    });
  });

  return (
    <section
      id="education"
      className="max-w-[987px] mx-auto px-4 sm:px-6 lg:px-8 bg-[#121212] pt-40"
    >
      {/* Header */}
      <div
        id="edu-head"
        className="flex h-10 justify-between items-center gap-10 md:gap-15"
      >
        <h2 className="text-[#E0F11F] text-4xl font-bold font-[pfTwo]">
          EDUCATION
        </h2>

        <div className="w-full h-full flex items-center">
          <div className="h-1 w-full bg-[#F0F0F033]"></div>
          <div className="h-1 w-8 md:w-10 bg-[#E0F11F]"></div>
        </div>
      </div>

      {/* Full-Width Rows (No Top/Bottom Outer Borders) */}
      <div
        id="edu-list"
        className="flex flex-col mt-12 divide-y divide-[#F0F0F033]"
      >
        {educationData.map((item, index) => (
          <div
            key={index}
            className="edu-row py-10 first:pt-4 last:pb-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
          >
            <div className="flex flex-col gap-1">
              <h4 className="font-[pfFour] text-[#f0f0f0] text-lg md:text-xl">
                {item.degree}
              </h4>
              <span className="font-[pfOne] font-semibold text-[#f0f0f080] text-sm">
                {item.institution}
              </span>
            </div>

            <span className="font-[pfOne] font-semibold text-[#E0F11F] text-sm sm:text-base tracking-wide">
              {item.period}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
