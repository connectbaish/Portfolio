import React from "react";
import Image from "next/image";
import banner from "../../../public/assets/Images/banner.png";

const AboutMeSection = () => {
  return (
    <>
      {/* Banner Section */}
      <div className="bg-white flex items-center justify-center p-6">
        <Image src={banner} width={700} height={350} alt="about photo" />
      </div>

      {/* Main About Section */}
      <section className="flex justify-center px-60 py-6">
        <div className="bg-gray-100 p-20 rounded-2xl shadow-lg w-full">
          {/* My Story */}
          <h1 className="text-4xl font-semibold text-center pb-8">My Story</h1>
          <p className="text-xl text-center leading-relaxed">
            Hi! I'm Baishnavi, a passionate Front-End Developer and Computer
            Science student dedicated to building engaging, responsive, and
            user-friendly digital experiences. My journey began with curiosity
            about how websites work, and it has grown into a passion for
            crafting intuitive user interfaces, writing clean and scalable code,
            and turning ideas into interactive products.
            <br />
            <br />I specialize in HTML, CSS, JavaScript, and React, and I enjoy
            translating design concepts into seamless, pixel-perfect interfaces.
            When I'm not coding, I explore new front-end frameworks, contribute
            to open-source projects, and share knowledge with the developer
            community. I believe in continuous learning and staying updated with
            the latest front-end trends, ensuring that every project I work on
            delivers great user experiences and modern web standards.
          </p>

          {/* Tech Stack */}
          <h1 className="text-4xl font-semibold text-center py-10">
            Tech Stack
          </h1>
          <div className="grid grid-cols-4 text-xl text-center font-extrabold font-serif py-4">
            <h1 className="border-r border-gray-300">HTML</h1>
            <h1 className="border-r border-gray-300">CSS</h1>
            <h1 className="border-r border-gray-300">JavaScript</h1>
            <h1>TypeScript</h1>
          </div>
          <div className="grid grid-cols-4 text-xl text-center font-extrabold font-serif py-4">
            <h1 className="border-r border-gray-300">React</h1>
            <h1 className="border-r border-gray-300">Next.js</h1>
            <h1 className="border-r border-gray-300">Tailwind CSS</h1>
            <h1>Ant Design</h1>
          </div>

          <h1 className="text-4xl font-semibold text-center py-10">
            Experience / Projects
          </h1>
          <ul className="list-disc list-inside text-lg  text-center  leading-relaxed">
            <li>
              <span className="font-semibold">Internship:</span> Front-End
              Developer Intern at XYZ Company – Worked on building responsive
              dashboards and improving UI/UX.
            </li>
            <li>
              <span className="font-semibold">Personal Projects:</span> Built a
              weather monitoring app, portfolio website, and interactive games
              for kids using React.
            </li>
            <li>
              <span className="font-semibold">Open-Source:</span> Contributed to
              documentation and bug fixes on GitHub repositories.
            </li>
          </ul>

          {/* Education */}
          <h1 className="text-4xl font-semibold text-center py-10">
            Education
          </h1>
          <p className="text-lg text-center">
            Pursuing B.Tech in Computer Science — Expected Graduation: 2025
          </p>

          {/* Achievements / Certifications */}
          <h1 className="text-4xl font-semibold text-center py-10">
            Achievements & Certifications
          </h1>
          <ul className="list-disc list-inside text-lg  text-center  leading-relaxed">
            <li>Completed freeCodeCamp Responsive Web Design Certification</li>
            <li>Participated in Hackathon XYZ and secured Top 10 position</li>
            <li>Udemy Certification in React & Next.js Development</li>
          </ul>

          {/* Hobbies / Personal Touch */}
          <h1 className="text-4xl font-semibold text-center py-10">Hobbies</h1>
          <p className="text-lg text-center">
            Along with coding, I love singing, exploring new tech, writing, and
            brainstorming.
          </p>

          {/* Call-to-Action */}
          <h1 className="text-4xl font-semibold text-center py-10">
            Let's Connect
          </h1>
          <p className="text-lg text-center">
            I’m always open to collaborating on exciting projects or just
            talking about web development.{" "}
            <a
              href="mailto:your.email@example.com"
              className="text-blue-600 underline"
            >
              Let’s connect!
            </a>
          </p>
        </div>
      </section>
    </>
  );
};

export default AboutMeSection;
