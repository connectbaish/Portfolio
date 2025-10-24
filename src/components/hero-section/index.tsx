"use client";
import React, {useState} from "react";
import Image from "next/image";
// import myPhoto from "../../../public/assets/Images/myPhoto.jpg";
import photo from "../../../public/assets/Images/photo.jpg";
import Myconnect from "../connect";
const HeroSection = () => {
  return (
    <>
      <section className="flex justify-center px-60 py-10">
        {" "}
        <div className="grid grid-cols-1 md:grid-cols-2 items-center w-full">
          <div className="flex flex-col space-y-6">
            {/* <button className="bg-gray-100 rounded-full w-fit pl-4 p-2 pr-4 cursor-pointer">
              connect
            </button> */}
            <Myconnect />
            <h1 className="text-6xl ">
              Hi I am <br />
              Baishnavi Sharma
            </h1>
            <h2 className="text-xl font-semibold text-gray-700">
              FRONTEND DEVELOPER
            </h2>
            <h3 className="text-gray-600 max-w-md text-xl">
              I am a passionate frontend developer focused on building
              interactive, user-friendly, and visually appealing web
              applications. I love working with React, Next.js, and modern web
              technologies.
            </h3>
          </div>
          <div className="flex justify-center">
            <Image
              src={photo}
              alt="Baishnavi Sharma"
              width={400}
              height={400}
              className="rounded-2xl shadow-lg object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;
