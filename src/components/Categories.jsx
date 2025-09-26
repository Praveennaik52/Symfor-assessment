import React from "react";
import BreakfastIcon from "../assets/Breakfast.png";

const Categories = () => {
  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Categories</h2>
          <a
            href="#"
            className="bg-blue-100 text-blue-500 font-bold py-2 px-4 rounded-full hover:bg-blue-200"
          >
            View All Categories
          </a>
        </div>
        {/* Hardcoded categories instead of mapping */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          <div className="flex flex-col items-center justify-center bg-gray-100 hover:bg-blue-100 p-6 rounded-lg shadow-sm transition-colors">
            <div className="text-4xl mb-2">
              <img src={BreakfastIcon} className="rounded-full" />
            </div>
            <div className="font-bold text-gray-800">Breakfast</div>
          </div>
          <div className="flex flex-col items-center justify-center bg-gray-100 hover:bg-blue-100 p-6 rounded-lg shadow-sm transition-colors">
            <div className="text-4xl mb-2">??</div>
            <div className="font-bold text-gray-800">Vegan</div>
          </div>
          <div className="flex flex-col items-center justify-center bg-gray-100 hover:bg-blue-100 p-6 rounded-lg shadow-sm transition-colors">
            <div className="text-4xl mb-2">??</div>
            <div className="font-bold text-gray-800">Meat</div>
          </div>
          <div className="flex flex-col items-center justify-center bg-gray-100 hover:bg-blue-100 p-6 rounded-lg shadow-sm transition-colors">
            <div className="text-4xl mb-2">??</div>
            <div className="font-bold text-gray-800">Dessert</div>
          </div>
          <div className="flex flex-col items-center justify-center bg-gray-100 hover:bg-blue-100 p-6 rounded-lg shadow-sm transition-colors">
            <div className="text-4xl mb-2">??</div>
            <div className="font-bold text-gray-800">Lunch</div>
          </div>
          <div className="flex flex-col items-center justify-center bg-gray-100 hover:bg-blue-100 p-6 rounded-lg shadow-sm transition-colors">
            <div className="text-4xl mb-2">??</div>
            <div className="font-bold text-gray-800">Chocolate</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;
