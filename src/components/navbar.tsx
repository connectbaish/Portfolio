import Link from "next/link";
import React from "react";

const Navbar = () => (
  <>
    <div className="bg-gray-200 border border-gray-100 p-6">
      <div className="flex flex-row justify-around">
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold ">Baishnavi Sharma</h1>
          <h2 className="text-xl font-semibold  text-gray-500 ">
            Frontend Developer
          </h2>
        </div>
        {/* 
        <h1 className="text-xl font-semibold pt-2 cursor-pointer ">Home</h1>
        <h1 className="text-xl font-semibold pt-2 cursor-pointer">About</h1>
        <h1 className="text-xl font-semibold pt-2 cursor-pointer">Skills</h1>
        <h1 className="text-xl font-semibold pt-2 cursor-pointer">Contact</h1> */}
        <div className="">
          <nav>
            <ul className="text-xl font-semibold pt-2 cursor-pointer flex flex-row space-x-70">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
              <button className="border p-2 bg-white cursor-pointer hover:bg-black hover:text-white rounded">Get In Touch</button>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  </>
);

export default Navbar;
