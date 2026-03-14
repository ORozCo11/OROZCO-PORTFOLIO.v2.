import React, { useState } from "react"; // Added useState
import { BiBadgeCheck } from "react-icons/bi";
import { FaArrowRight, FaXmark } from "react-icons/fa6"; // Added X icon for closing
import { Link } from "react-router-dom";

const Certifications = () => {
 
  const certs = [
    {
      name: "Rapid Application Development",
      issuer: "Alliance Software Inc.",
      image: "/public/RapidApplicationDevelopment-Completion.jpg", 
    },
    {
      name: "Rapid Application Development (Certificate of Merit)",
      issuer: "Alliance Software Inc.",
      image: "/public/RapidApplicationDevelopment-Merit.jpg",
    }
  ];


  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <div className="card rounded-3xl h-full relative">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <BiBadgeCheck className="text-xl"/>
          <h2 className="text-lg font-bold">Certifications</h2>
        </div>
        <Link to="/all-certifications" className="text-xs font-semibold opacity-60 hover:opacity-100 flex items-center gap-1 transition-opacity">
          View All <FaArrowRight className="text-[10px]"/>
        </Link>
      </div>
      
      <div className="space-y-3">
        {certs.slice(0, 4).map((cert, index) => (
          <div
            key={index}
            onClick={() => setSelectedImg(cert.image)} // 3. Set image on click
            className="group flex flex-col p-2 bg-[var(--bg-color)] rounded-xl border border-[var(--border-color)] hover:border-blue-500 transition-all cursor-pointer"
          >
            <h3 className="text-sm font-bold group-hover:text-blue-500 transition-colors">
              {cert.name}
            </h3>
            <p className="text-xs mt-1 opacity-70">
              {cert.issuer}
            </p>
          </div>
        ))}
      </div>

      {/* 4. The Modal Overlay */}
      {selectedImg && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setSelectedImg(null)} // Close when clicking background
        >
          <div className="relative max-w-3xl w-full flex flex-col items-center">
            <button 
              className="absolute -top-10 right-0 text-white text-2xl hover:text-blue-400"
              onClick={() => setSelectedImg(null)}
            >
              <FaXmark />
            </button>
            <img 
              src={selectedImg} 
              alt="Certification" 
              className="rounded-lg shadow-2xl max-h-[80vh] object-contain"
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the image itself
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default Certifications;