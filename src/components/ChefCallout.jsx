import React from 'react';

const ChefCallout = () => {
  return (
    <div className="bg-blue-50">
      <div className="container mx-auto px-6 py-16 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 leading-tight mb-4">
              Everyone can be a chef in their own kitchen
            </h2>
            <p className="text-gray-600 mb-8">
              Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim ad minim.
            </p>
            <a href="#" className="bg-black text-white font-bold py-3 px-8 rounded-full hover:bg-gray-800">
              Learn More
            </a>
          </div>
        </div>
        <div className="md:w-1/2 mt-8 md:mt-0 md:ml-12">
          <img src="https://picsum.photos/seed/chef/600/500" alt="Smiling Chef" className="rounded-lg shadow-lg w-full" />
        </div>
      </div>
    </div>
  );
};

export default ChefCallout;