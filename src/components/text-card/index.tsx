import { title } from "process";
import React from "react";

interface CardProps {
title: string;
subtitle: string;

}

const CardComponent:React.FC<CardProps> = ({title,subtitle}) => {
  return (
    <>
      <div className="bg-gray-100 w-full h-full p-40">
        <h1 className="text-black font-semibold text-center justify-center text-6xl pb-5">
          {title}
        </h1>
        <p className="text-gray-700 font-semibold text-center justify-center text-2xl">
          {subtitle}
        </p>
      </div>
    </>
  );
};

export default CardComponent;
