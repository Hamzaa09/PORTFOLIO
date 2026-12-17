import { useGSAP } from "@gsap/react";
import gsap from "gsap/all";
import React from "react";

const About = () => {
  useGSAP(() => {
    gsap.from("#head", {
      scrollTrigger: {
        trigger: "#head",
        start: "top 90%",
        end: "+=300",
      },
      yPercent: 100,
      opacity: 0,
      duration: 1.2,
      ease: "expo.out",
    });

    gsap.from("#body", {
      scrollTrigger: {
        trigger: "#body",
        start: "top 90%",
        end: "+=300",
      },
      yPercent: 10,
      opacity: 0,
      duration: 1.2,
      ease: "expo.out",
    });

    gsap.from("#divs", {
      scrollTrigger: {
        trigger: "#divs",
        start: "top bottom",
        end: "+=100",
      },
      yPercent: 10,
      opacity: 0,
      duration: 1.2,
      ease: "expo.out",
    });
  });
  return (
    <section
      id="about"
      className="max-w-[987px] mx-auto px-4 sm:px-6 lg:px-8 bg-[#121212] pt-25"
    >
      <div
        id="head"
        className="flex h-10 justify-between items-center gap-10 md:gap-15"
      >
        <h2 className="text-[#E0F11F] text-4xl font-bold font-[pfTwo]">
          ABOUT
        </h2>

        <div className="w-full h-full flex items-center">
          <div className="h-1 w-full bg-[#F0F0F033]"></div>
          <div className="h-1 w-8 md:w-10 bg-[#E0F11F]"></div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-5 mt-10">
        <div className="py-3 w-full lg:w-1/2">
          <p
            id="body"
            className="text-xl font-[pfOne] text-[#F0F0F080] leading-9 sticky top-30"
          >
            I like working across different areas instead of sticking to one, from console programs in C, C++ and Java, to full-stack web applications, to small projects in computer vision and automation. Each one has taught me something the others didn't.
          </p>
        </div>

        <div id="body" className="w-full lg:w-1/2">
          <div className="py-3">
            <p className="text-xl font-[pfOne] text-[#F0F0F0] leading-8">
              I am currently pursuing a Bachelor of Science in CS at Dawood University of Engineering & Technology. Alongside my coursework, I have built projects such as a queue-and-stack based cafe management system, a real-time chat application, and a full-stack e-commerce store using the MERN stack. I have also worked on a computer vision project that controls a computer using hand gestures, and on automation workflows using n8n. These projects have helped me understand programming, algorithms, and software development in a practical way, and I am now working on strengthening my knowledge of AI/ML. <a href="https://github.com/Hamzaa09/" className="text-blue-700 text-base">github <span className="font-medium">↗</span></a>
            </p>
          </div>

          <div id="divs" className="mt-10 flex flex-col gap-3 relative">
            {/* <div className="shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] sticky top-30 z-6 bg-[#E0F11F] my-2 rounded-xl flex justify-between px-4 py-8 items-center">
              <div className="w-1/2">
                <h4 className="font-semibold text-xl">MERN Stack</h4>
                <p className="text-lg mt-2 leading-6 pr-3">
                  Full-stack web development
                </p>
              </div>

              <div className="text-6xl px-4 border-1 border-[#E0F11F] border-l-[#1212124D] font-bold text-[#1212124D] text-center w-1/2">
                92%
              </div>
            </div>

            <div className="shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] sticky top-30 z-7 bg-[#E0F11F] my-2 rounded-xl flex justify-between px-4 py-8 items-center">
              <div className="w-1/2">
                <h4 className="font-semibold text-xl">FrontEnd</h4>
                <p className="text-lg mt-2 leading-6 pr-3">
                  React, Tailwind, ShadCN, Zustand, Redux, GSAP.
                </p>
              </div>

              <div className="text-6xl px-4 border-1 border-[#E0F11F] border-l-[#1212124D] font-bold text-[#1212124D] text-center w-1/2">
                95%
              </div>
            </div>

            <div className="shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] sticky top-30 z-8 bg-[#E0F11F] my-2 rounded-xl flex justify-between px-4 py-8 items-center">
              <div className="w-1/2">
                <h4 className="font-semibold text-xl">BackEnd</h4>
                <p className="text-lg mt-2 leading-6 pr-3">
                  NodeJS, Express, MongoDB, RESTAPI, TypeScript.
                </p>
              </div>

              <div className="text-6xl px-4 border-1 border-[#E0F11F] border-l-[#1212124D] font-bold text-[#1212124D] text-center w-1/2">
                90%
              </div>
            </div>

            <div className="shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] sticky top-30 z-9 bg-[#E0F11F] my-2 rounded-xl flex justify-between px-4 py-8 items-center">
              <div className="w-1/2">
                <h4 className="font-semibold text-xl">Git / GitHub</h4>
                <p className="text-lg mt-2 leading-6 pr-3">
                  Version control & collaboration
                </p>
              </div>

              <div className="text-6xl px-4 border-1 border-[#E0F11F] border-l-[#1212124D] font-bold text-[#1212124D] text-center w-1/2">
                85%
              </div>
            </div> */}


            <div className="shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] sticky top-30 z-6 bg-[#E0F11F] my-2 rounded-xl flex justify-between px-4 py-8 items-center">
              <div className="w-1/2">
                <h4 className="font-semibold text-xl">MERN Stack</h4>
                <p className="text-lg mt-2 leading-6 pr-3">
                  Scalable full-stack web applications & APIs
                </p>
              </div>
              <div className="text-6xl px-4 border-1 border-[#E0F11F] border-l-[#1212124D] font-bold text-[#1212124D] text-center w-1/2">
                92%
              </div>
            </div>

            <div className="shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] sticky top-30 z-6 bg-[#E0F11F] my-2 rounded-xl flex justify-between px-4 py-8 items-center">
              <div className="w-1/2">
                <h4 className="font-semibold text-xl">C / C++ / Java</h4>
                <p className="text-lg mt-2 leading-6 pr-3">
                  OOP, Data Structures & Problem Solving
                </p>
              </div>
              <div className="text-6xl px-4 border-1 border-[#E0F11F] border-l-[#1212124D] font-bold text-[#1212124D] text-center w-1/2">
                87%
              </div>
            </div>

            <div className="shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] sticky top-30 z-6 bg-[#E0F11F] my-2 rounded-xl flex justify-between px-4 py-8 items-center">
              <div className="w-1/2">
                <h4 className="font-semibold text-xl">Computer Vision</h4>
                <p className="text-lg mt-2 leading-6 pr-3">
                  Real-time object detection & tracking (OpenCV, MediaPipe)
                </p>
              </div>
              <div className="text-6xl px-4 border-1 border-[#E0F11F] border-l-[#1212124D] font-bold text-[#1212124D] text-center w-1/2">
                85%
              </div>
            </div>

            <div className="shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] sticky top-30 z-6 bg-[#E0F11F] my-2 rounded-xl flex justify-between px-4 py-8 items-center">
              <div className="w-1/2">
                <h4 className="font-semibold text-xl">AI Automation</h4>
                <p className="text-lg mt-2 leading-6 pr-3">
                  AI agents & worflow automations using n8n
                </p>
              </div>
              <div className="text-6xl px-4 border-1 border-[#E0F11F] border-l-[#1212124D] font-bold text-[#1212124D] text-center w-1/2">
                90%
              </div>
            </div>

            <div className="shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] sticky top-30 z-6 bg-[#E0F11F] my-2 rounded-xl flex justify-between px-4 py-8 items-center">
              <div className="w-1/2">
                <h4 className="font-semibold text-xl">Tools & Deployment</h4>
                <p className="text-lg mt-2 leading-6 pr-3">
                  Git, GitHub, Vercel, Render & AWS
                </p>
              </div>
              <div className="text-6xl px-4 border-1 border-[#E0F11F] border-l-[#1212124D] font-bold text-[#1212124D] text-center w-1/2">
                70%
              </div>
            </div>


          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
