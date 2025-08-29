import React, { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiEdit, FiUser, FiBook, FiHeart, FiSettings } from 'react-icons/fi';

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState('recipes');
  
  // Sample user data
  const user = {
    name: "Alex Johnson",
    bio: "Food enthusiast & home chef",
    email: "alex.johnson@example.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    about: "I'm passionate about creating delicious meals with simple ingredients. I love experimenting with flavors from around the world and sharing my culinary adventures."
  };

  // Sample recipes
  const recipes = [
    { id: 1, title: "Spicy Thai Basil Chicken", image: "https://source.unsplash.com/random/300x200/?thai,food", likes: 124 },
    { id: 2, title: "Homemade Sourdough Bread", image: "https://source.unsplash.com/random/300x200/?bread", likes: 89 },
    { id: 3, title: "Avocado Chocolate Mousse", image: "https://source.unsplash.com/random/300x200/?dessert", likes: 156 },
    { id: 4, title: "Vegetable Paella", image: "https://source.unsplash.com/random/300x200/?paella", likes: 72 },
    { id: 5, title: "Beef Wellington", image: "https://source.unsplash.com/random/300x200/?beef", likes: 203 },
    { id: 6, title: "Matcha Latte", image: "https://source.unsplash.com/random/300x200/?matcha", likes: 118 },
  ];

  const favorites = recipes.slice(0, 3); // Sample favorites

  return (
    <div className="profile-container">
      <style jsx>{`
        .profile-container {
          margin-top:2cm;
          min-height: 100vh;
          background-color: #f9fafb;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        
        .shadow-sm {
          box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
        }
        
        .shadow-md {
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
        }
        
        .rounded-full {
          border-radius: 9999px;
        }
        
        .rounded-lg {
          border-radius: 0.5rem;
        }
        
        .rounded-md {
          border-radius: 0.375rem;
        }
        
        .border {
          border-width: 1px;
          border-style: solid;
        }
        
        .border-4 {
          border-width: 4px;
        }
        
        .border-b {
          border-bottom-width: 1px;
          border-bottom-style: solid;
        }
        
        .border-b-2 {
          border-bottom-width: 2px;
          border-bottom-style: solid;
        }
        
        .border-transparent {
          border-color: transparent;
        }
        
        .border-white {
          border-color: white;
        }
        
        .border-gray-200 {
          border-color: #e5e7eb;
        }
        
        .border-gray-300 {
          border-color: #d1d5db;
        }
        
        .border-indigo-600 {
          border-color: #4f46e5;
        }
        
        .bg-white {
          background-color: white;
        }
        
        .bg-indigo-600 {
          background-color: #4f46e5;
        }
        
        .bg-gray-50 {
          background-color: #f9fafb;
        }
        
        .hover\\:bg-indigo-700:hover {
          background-color: #4338ca;
        }
        
        .hover\\:shadow-md:hover {
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
        }
        
        .text-gray-900 {
          color: #111827;
        }
        
        .text-gray-700 {
          color: #374151;
        }
        
        .text-gray-600 {
          color: #4b5563;
        }
        
        .text-gray-500 {
          color: #6b7280;
        }
        
        .text-indigo-600 {
          color: #4f46e5;
        }
        
        .text-white {
          color: white;
        }
        
        .text-red-500 {
          color: #ef4444;
        }
        
        .hover\\:text-gray-700:hover {
          color: #374151;
        }
        
        .hover\\:border-gray-300:hover {
          border-color: #d1d5db;
        }
        
        .transition {
          transition-property: background-color, border-color, color, fill, stroke, opacity, box-shadow, transform;
          transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
          transition-duration: 150ms;
        }
        
        .flex {
          display: flex;
        }
        
        .flex-col {
          flex-direction: column;
        }
        
        .flex-row {
          flex-direction: row;
        }
        
        .flex-wrap {
          flex-wrap: wrap;
        }
        
        .items-center {
          align-items: center;
        }
        
        .items-start {
          align-items: flex-start;
        }
        
        .justify-center {
          justify-content: center;
        }
        
        .justify-start {
          justify-content: flex-start;
        }
        
        .gap-2 {
          gap: 0.5rem;
        }
        
        .gap-4 {
          gap: 1rem;
        }
        
        .gap-6 {
          gap: 1.5rem;
        }
        
        .space-x-8 > * + * {
          margin-left: 2rem;
        }
        
        .w-full {
          width: 100%;
        }
        
        .w-32 {
          width: 8rem;
        }
        
        .h-32 {
          height: 8rem;
        }
        
        .h-48 {
          height: 12rem;
        }
        
        .p-2 {
          padding: 0.5rem;
        }
        
        .p-4 {
          padding: 1rem;
        }
        
        .p-6 {
          padding: 1.5rem;
        }
        
        .py-2 {
          padding-top: 0.5rem;
          padding-bottom: 0.5rem;
        }
        
        .py-4 {
          padding-top: 1rem;
          padding-bottom: 1rem;
        }
        
        .py-8 {
          padding-top: 2rem;
          padding-bottom: 2rem;
        }
        
        .px-1 {
          padding-left: 0.25rem;
          padding-right: 0.25rem;
        }
        
        .px-4 {
          padding-left: 1rem;
          padding-right: 1rem;
        }
        
        .px-6 {
          padding-left: 1.5rem;
          padding-right: 1.5rem;
        }
        
        .py-8 {
          padding-top: 2rem;
          padding-bottom: 2rem;
        }
        
        .mt-1 {
          margin-top: 0.25rem;
        }
        
        .mt-2 {
          margin-top: 0.5rem;
        }
        
        .mt-4 {
          margin-top: 1rem;
        }
        
        .mt-6 {
          margin-top: 1.5rem;
        }
        
        .mb-4 {
          margin-bottom: 1rem;
        }
        
        .mb-6 {
          margin-bottom: 1.5rem;
        }
        
        .mr-1 {
          margin-right: 0.25rem;
        }
        
        .mr-2 {
          margin-right: 0.5rem;
        }
        
        .object-cover {
          object-fit: cover;
        }
        
        .overflow-hidden {
          overflow: hidden;
        }
        
        .relative {
          position: relative;
        }
        
        .absolute {
          position: absolute;
        }
        
        .bottom-0 {
          bottom: 0;
        }
        
        .right-0 {
          right: 0;
        }
        
        .text-center {
          text-align: center;
        }
        
        .text-left {
          text-align: left;
        }
        
        .text-sm {
          font-size: 0.875rem;
          line-height: 1.25rem;
        }
        
        .font-medium {
          font-weight: 500;
        }
        
        .font-semibold {
          font-weight: 600;
        }
        
        .font-bold {
          font-weight: 700;
        }
        
        .text-xl {
          font-size: 1.25rem;
          line-height: 1.75rem;
        }
        
        .text-3xl {
          font-size: 1.875rem;
          line-height: 2.25rem;
        }
        
        .grid {
          display: grid;
        }
        
        .grid-cols-1 {
          grid-template-columns: repeat(1, minmax(0, 1fr));
        }
        
        .grid-cols-2 {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        
        .grid-cols-3 {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }
        
        .max-w-6xl {
          max-width: 72rem;
        }
        
        .mx-auto {
          margin-left: auto;
          margin-right: auto;
        }
        
        @media (min-width: 640px) {
          .sm\\:px-6 {
            padding-left: 1.5rem;
            padding-right: 1.5rem;
          }
          
          .sm\\:grid-cols-2 {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        
        @media (min-width: 1024px) {
          .lg\\:px-8 {
            padding-left: 2rem;
            padding-right: 2rem;
          }
          
          .lg\\:grid-cols-3 {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }
        
        @media (min-width: 768px) {
          .md\\:flex-row {
            flex-direction: row;
          }
          
          .md\\:items-start {
            align-items: flex-start;
          }
          
          .md\\:text-left {
            text-align: left;
          }
          
          .md\\:mx-0 {
            margin-left: 0;
            margin-right: 0;
          }
        }
      `}</style>

      {/* Profile Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <div className="relative">
              <img 
                src={user.avatar} 
                alt={user.name} 
                className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-md"
              />
              <button className="absolute bottom-0 right-0 bg-indigo-600 text-white p-2 rounded-full shadow-md hover:bg-indigo-700 transition">
                <FiEdit size={16} />
              </button>
            </div>
            
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
              <p className="text-gray-600 mt-1">{user.bio}</p>
              
              <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4">
                <div className="flex items-center text-gray-600">
                  <FiMail className="mr-2 text-indigo-600" />
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <FiPhone className="mr-2 text-indigo-600" />
                  <span>{user.phone}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <FiMapPin className="mr-2 text-indigo-600" />
                  <span>{user.location}</span>
                </div>
              </div>
              
              <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition flex items-center gap-2 mx-auto md:mx-0">
                <FiEdit size={16} />
                Edit Profile
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('about')}
              className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${activeTab === 'about' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
            >
              <FiUser size={16} />
              About Me
            </button>
            <button
              onClick={() => setActiveTab('recipes')}
              className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${activeTab === 'recipes' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
            >
              <FiBook size={16} />
              My Recipes
            </button>
            <button
              onClick={() => setActiveTab('favorites')}
              className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${activeTab === 'favorites' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
            >
              <FiHeart size={16} />
              Favorites
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${activeTab === 'settings' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
            >
              <FiSettings size={16} />
              Settings
            </button>
          </nav>
        </div>
      </div>
      
      {/* Tab Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'about' && (
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">About Me</h2>
            <p className="text-gray-600">{user.about}</p>
          </div>
        )}
        
        {activeTab === 'recipes' && (
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-6">My Recipes</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {recipes.map(recipe => (
                <div key={recipe.id} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">
                  <img src={recipe.image} alt={recipe.title} className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <h3 className="font-medium text-gray-900">{recipe.title}</h3>
                    <div className="flex items-center mt-2 text-gray-600">
                      <FiHeart className="mr-1 text-red-500" />
                      <span>{recipe.likes} likes</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {activeTab === 'favorites' && (
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Favorite Recipes</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {favorites.map(recipe => (
                <div key={recipe.id} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">
                  <img src={recipe.image} alt={recipe.title} className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <h3 className="font-medium text-gray-900">{recipe.title}</h3>
                    <div className="flex items-center mt-2 text-gray-600">
                      <FiHeart className="mr-1 text-red-500" />
                      <span>{recipe.likes} likes</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {activeTab === 'settings' && (
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Account Settings</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input 
                  type="email" 
                  defaultValue={user.email} 
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Phone</label>
                <input 
                  type="tel" 
                  defaultValue={user.phone} 
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Location</label>
                <input 
                  type="text" 
                  defaultValue={user.location} 
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
                />
              </div>
              <button className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition">
                Save Changes
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;