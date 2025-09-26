import React from 'react';

const RecipesGrid = () => {
  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Simple and tasty recipes</h2>
          <p className="text-gray-500 mt-2">Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim ad minim.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {/* Card 1 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img src="https://picsum.photos/seed/burger/400/300" alt="Big and Juicy Wagyu Beef Cheeseburger" className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-lg mb-2">Big and Juicy Wagyu Beef Cheeseburger</h3>
              <div className="flex items-center text-sm text-gray-500">
                <span>30 minutes</span>
                <span className="mx-2">|</span>
                <span>Snack</span>
              </div>
            </div>
          </div>
          {/* Card 2 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img src="https://picsum.photos/seed/pasta/400/300" alt="Fresh Lime Roasted Salmon with Ginger Sauce" className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-lg mb-2">Fresh Lime Roasted Salmon with Ginger Sauce</h3>
              <div className="flex items-center text-sm text-gray-500">
                <span>30 minutes</span>
                <span className="mx-2">|</span>
                <span>Fish</span>
              </div>
            </div>
          </div>
          {/* Card 3 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img src="https://picsum.photos/seed/pancakes/400/300" alt="Strawberry Cream Waffles" className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-lg mb-2">Strawberry Cream Waffles</h3>
              <div className="flex items-center text-sm text-gray-500">
                <span>45 minutes</span>
                <span className="mx-2">|</span>
                <span>Dessert</span>
              </div>
            </div>
          </div>
          {/* Card 4 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img src="https://picsum.photos/seed/salad/400/300" alt="Fresh and Healthy Mixed Mayonnaise Salad" className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-lg mb-2">Fresh and Healthy Mixed Mayonnaise Salad</h3>
              <div className="flex items-center text-sm text-gray-500">
                <span>15 minutes</span>
                <span className="mx-2">|</span>
                <span>Healthy</span>
              </div>
            </div>
          </div>
          {/* Card 5 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img src="https://picsum.photos/seed/meatballs/400/300" alt="Spicy Chicken and Vegetable Stir-fry" className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-lg mb-2">Spicy Chicken and Vegetable Stir-fry</h3>
              <div className="flex items-center text-sm text-gray-500">
                <span>25 minutes</span>
                <span className="mx-2">|</span>
                <span>Lunch</span>
              </div>
            </div>
          </div>
          {/* Card 6 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img src="https://picsum.photos/seed/smoothie/400/300" alt="Berry and Banana Smoothie" className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-lg mb-2">Berry and Banana Smoothie</h3>
              <div className="flex items-center text-sm text-gray-500">
                <span>10 minutes</span>
                <span className="mx-2">|</span>
                <span>Breakfast</span>
              </div>
            </div>
          </div>
          {/* Card 7 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img src="https://picsum.photos/seed/tacos/400/300" alt="Quick and Easy Fish Tacos" className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-lg mb-2">Quick and Easy Fish Tacos</h3>
              <div className="flex items-center text-sm text-gray-500">
                <span>20 minutes</span>
                <span className="mx-2">|</span>
                <span>Dinner</span>
              </div>
            </div>
          </div>
          {/* Card 8 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img src="https://picsum.photos/seed/soup/400/300" alt="Hearty Tomato and Basil Soup" className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-lg mb-2">Hearty Tomato and Basil Soup</h3>
              <div className="flex items-center text-sm text-gray-500">
                <span>35 minutes</span>
                <span className="mx-2">|</span>
                <span>Soup</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipesGrid;