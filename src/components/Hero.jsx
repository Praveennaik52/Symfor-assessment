import React from "react";
import BannerImage from "../assets/Banner.png";

const Hero = () => {
  return (
    <div className="bg-blue-100 m-5 rounded-lg">
      <div className="container mx-auto px-6 py-16 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 lg:w-2/5">
          <div className="inline-block bg-red-100 text-red-500 text-sm font-semibold px-3 py-1 rounded-full mb-4">
            Hot Recipes
          </div>
          <h1
            style={{ lineHeight: "1.2" }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4"
          >
            Spicy delicious chicken wings
          </h1>
          <p className="text-gray-600 mb-8">
            A flavorful and juicy chicken wing recipe that's perfect for any
            occasion. Easy to make and guaranteed to be a crowd-pleaser.
          </p>
          <div className="flex items-center text-gray-500 mb-8">
            <div className="flex items-center mr-6">
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                ></path>
              </svg>
              <span>30 minutes</span>
            </div>
            <div className="flex items-center">
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                ></path>
              </svg>
              <span>1 dish</span>
            </div>
          </div>
          <div className="flex items-center mb-8">
            <img
              src="https://i.pravatar.cc/40?u=johnsmith"
              alt="John Smith"
              className="w-10 h-10 rounded-full mr-4"
            />
            <div>
              <p className="font-bold text-gray-800">John Smith</p>
              <p className="text-sm text-gray-500">March 2022</p>
            </div>
          </div>
          <a
            href="#"
            className="bg-black text-white font-bold py-3 px-8 rounded-full hover:bg-gray-800"
          >
            View Recipes
          </a>
        </div>
        <div className="md:w-1/2 lg:w-3/5 mt-8 md:mt-0 md:ml-12">
          <img
            src={BannerImage}
            alt="Spicy chicken wings"
            className="rounded-lg shadow-lg w-full"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
