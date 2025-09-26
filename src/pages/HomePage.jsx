import React from 'react';
import Navbar from '../components/navbar';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import RecipesGrid from '../components/RecipesGrid';
import ChefCallout from '../components/ChefCallout';
import InstagramFeed from '../components/InstagramFeed';
import MoreRecipes from '../components/MoreRecipes';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';

const HomePage = () => {
  return (
    <div className="bg-white">
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <RecipesGrid />
        <ChefCallout />
        <InstagramFeed />
        <MoreRecipes />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;