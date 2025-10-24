import React, { useState } from "react";
import { FaLinkedin,  FaInstagram} from "react-icons/fa";

const Myconnect = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div>
      <button
        className="bg-gray-100 rounded-full w-fit pl-4 p-2 pr-4 cursor-pointer"
        onClick={() => setIsOpen(true)}
      >
        connect
      </button>
      {isOpen && (
        <button className="bg-gray-100 rounded-full w-fit pl-4 p-2 pr-4 cursor-pointer ml-4">
          <div className="flex space-x-4">
            <a href="https://linkedin.com/in/yourusername" target="_blank">
              {" "}
              <FaLinkedin size={30} color="#0A66C2" />
            </a>
            <a href="https://linkedin.com/in/yourusername" target="_blank">
              <FaLinkedin size={30} color="#0A66C2" />
            </a>
            <a href="https://instagram.com/yourusername" target="_blank">
              <FaInstagram size={30} color="#E4405F" />
            </a>
          </div>
        </button>
      )}
    </div>
  );
};

export default Myconnect;
