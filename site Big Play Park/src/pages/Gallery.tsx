import React, { useState } from "react";
import { Search, Filter, Camera, PlayCircle } from "lucide-react";
import { trackEvent } from "../lib/tracking";

const categories = ["Todos", "Estrutura", "Festas", "Área Baby", "Área Kids", "Eventos"];
const availableImages = [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35];
const items = availableImages.map((n, i) => ({
  id: i,
  title: ``,
  category: categories[Math.floor(Math.random() * (categories.length - 1)) + 1],
  type: "image",
  image: `/park-${n}.jpeg`
}));

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("Todos");

  const filteredItems = activeCategory === "Todos" 
    ? items 
    : items.filter(item => item.category === activeCategory);

  return (
    <div className="pt-56 pb-24 min-h-screen relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-20 -left-20 w-96 h-96 bg-primary/5 blur-3xl blob-shape" />
      <div className="absolute bottom-20 -right-20 w-96 h-96 bg-secondary/5 blur-3xl blob-shape" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-12 mb-24">
          <div className="text-center lg:text-left">
            <h1 className="text-7xl md:text-8xl font-display text-dark mb-6">Galeria de Alegria</h1>
            <p className="text-2xl text-gray-500 font-medium max-w-2xl">
              Dê uma espiadinha em toda a diversão que rola por aqui! 📸✨
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  trackEvent('ViewContent', { content_category: cat });
                }}
                className={`px-8 py-4 rounded-full font-display text-2xl transition-all shadow-xl border-4 ${
                  activeCategory === cat 
                  ? "bg-primary text-white scale-110 rotate-2 border-white bubbly-shadow shadow-primary/30" 
                  : "bg-white text-gray-500 border-gray-100 hover:bg-gray-50 hover:border-primary/20"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-10 space-y-10">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              className={`group relative overflow-hidden rounded-[4rem] break-inside-avoid shadow-2xl hover:shadow-primary/20 transition-all cursor-pointer border-[12px] border-white ${idx % 2 === 0 ? 'rotate-2' : '-rotate-2'} hover:rotate-0 bubbly-shadow bg-white`}
            >
              <img
                src={item.image}
                alt={item.category}
                className="w-full h-[600px] object-cover object-bottom transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-10">
                <div className="flex justify-between items-center text-white">
                  <div>
                    <span className="text-xl font-display uppercase tracking-widest mb-1 block drop-shadow-md">{item.category}</span>
                  </div>
                  <div className="bg-white/30 backdrop-blur-md p-4 rounded-3xl border-2 border-white/50">
                    {item.type === "video" ? <PlayCircle className="w-10 h-10 shadow-lg" /> : <Camera className="w-10 h-10 shadow-lg" />}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
