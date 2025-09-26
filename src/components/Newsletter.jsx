import React from 'react';

const Newsletter = () => {
  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-6">
        <div className="relative bg-blue-50 rounded-lg shadow-lg p-8 md:p-16 text-center">
          {/* Decorative illustrations (placeholders) */}
          <div className="absolute top-0 left-0 -mt-4 -ml-4 text-6xl opacity-10">??</div>
          <div className="absolute bottom-0 right-0 -mb-4 -mr-4 text-6xl opacity-10">??</div>

          <h2 className="text-3xl font-bold text-gray-800 mb-2">Deliciousness to your inbox</h2>
          <p className="text-gray-500 mb-6">Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim ad minim.</p>
          
          <form className="flex flex-col md:flex-row justify-center items-center max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Your email address..." 
              style={{ borderRadius: '9999px' }} 
              className="w-full md:w-auto flex-grow px-4 py-3 mb-2 md:mb-0 md:mr-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            <button 
              type="submit" 
              style={{ borderRadius: '9999px' }} 
              className="w-full md:w-auto bg-black text-white font-bold py-3 px-8 hover:bg-gray-800"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Newsletter;