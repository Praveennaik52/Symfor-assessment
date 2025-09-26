import React from 'react';

const InstagramFeed = () => {
  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Check out @foodieland on Instagram</h2>
          <p className="text-gray-500 mt-2">Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim ad minim.</p>
        </div>
        <div className="flex space-x-4 overflow-x-auto pb-4">
          <div className="flex-shrink-0 w-48 md:w-64 rounded-lg overflow-hidden shadow-md">
            <img src="https://picsum.photos/seed/insta1/300/300" alt="Instagram Post" className="w-full h-full object-cover" />
          </div>
          <div className="flex-shrink-0 w-48 md:w-64 rounded-lg overflow-hidden shadow-md">
            <img src="https://picsum.photos/seed/insta2/300/300" alt="Instagram Post" className="w-full h-full object-cover" />
          </div>
          <div className="flex-shrink-0 w-48 md:w-64 rounded-lg overflow-hidden shadow-md">
            <img src="https://picsum.photos/seed/insta3/300/300" alt="Instagram Post" className="w-full h-full object-cover" />
          </div>
          <div className="flex-shrink-0 w-48 md:w-64 rounded-lg overflow-hidden shadow-md">
            <img src="https://picsum.photos/seed/insta4/300/300" alt="Instagram Post" className="w-full h-full object-cover" />
          </div>
          <div className="flex-shrink-0 w-48 md:w-64 rounded-lg overflow-hidden shadow-md">
            <img src="https://picsum.photos/seed/insta5/300/300" alt="Instagram Post" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstagramFeed;