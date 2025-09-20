import React from "react";
import Image from "next/image";

const HomePage = () => {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-4">Welcome to My Website</h2>
      <p className="text-lg mb-6">
        This is the Home page built with Next.js 15 and TailwindCSS.
      </p>

      {/* Hero Image */}
      <div className="flex justify-center">
        <Image 
          src="/mahi.jpg" 
          alt="mahi Image" 
          width={300} 
          height={300} 
          className="rounded-2xl shadow-lg"
        />
      </div>
    </div>
  );
};

export default HomePage;
