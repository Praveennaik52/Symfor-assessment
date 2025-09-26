import React from 'react';

const MoreRecipes = () => {
  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-6">
        <div className="text-left mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Try this delicious recipe to make your day</h2>
          <p className="text-gray-500 mt-2">Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim ad minim.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img src="https://picsum.photos/seed/more1/400/300" alt="Delicious Chocolate Cake" className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-lg mb-2">Delicious Chocolate Cake</h3>
              <div className="flex items-center text-sm text-gray-500">
                <span>60 minutes</span>
                <span className="mx-2">|</span>
                <span>Dessert</span>
              </div>
            </div>
          </div>
          {/* Card 2 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img src="https://picsum.photos/seed/more2/400/300" alt="Healthy Green Salad" className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-lg mb-2">Healthy Green Salad</h3>
              <div className="flex items-center text-sm text-gray-500">
                <span>15 minutes</span>
                <span className="mx-2">|</span>
                <span>Salad</span>
              </div>
            </div>
          </div>
          {/* Card 3 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img src="https://picsum.photos/seed/more3/400/300" alt="Classic Beef Lasagna" className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-lg mb-2">Classic Beef Lasagna</h3>
              <div className="flex items-center text-sm text-gray-500">
                <span>90 minutes</span>
                <span className="mx-2">|</span>
                <span>Dinner</span>
              </div>
            </div>
          </div>
          {/* Card 4 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img src="https://picsum.photos/seed/more4/400/300" alt="Fruit and Nut Oatmeal" className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-lg mb-2">Fruit and Nut Oatmeal</h3>
              <div className="flex items-center text-sm text-gray-500">
                <span>10 minutes</span>
                <span className="mx-2">|</span>
                <span>Breakfast</span>
              </div>
            </div>
          </div>
          {/* Card 5 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img src="https://picsum.photos/seed/more5/400/300" alt="Cheesy Garlic Bread" className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-lg mb-2">Cheesy Garlic Bread</h3>
              <div className="flex items-center text-sm text-gray-500">
                <span>20 minutes</span>
                <span className="mx-2">|</span>
                <span>Snack</span>
              </div>
            </div>
          </div>
          {/* Card 6 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img src="https://picsum.photos/seed/more6/400/300" alt="Vegetable Curry" className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-lg mb-2">Vegetable Curry</h3>
              <div className="flex items-center text-sm text-gray-500">
                <span>40 minutes</span>
                <span className="mx-2">|</span>
                <span>Lunch</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MoreRecipes;