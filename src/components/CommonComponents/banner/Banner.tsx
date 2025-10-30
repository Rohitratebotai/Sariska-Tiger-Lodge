import React from "react";
import { useEffect, useState } from "react";

interface BannerProps {
  title?: string;
  image?: string;
  video?: string;
  height?: string; // for desktop
  mobileHeight?: string; // new prop
}

const Banner: React.FC<BannerProps> = ({ 
  title, 
  image, 
  video, 
  height = "700px", 
  mobileHeight = "70vh" 
}) => {
  const [bannerHeight, setBannerHeight] = useState(height);

  useEffect(() => {
    const handleResize = () => {
      setBannerHeight(window.innerWidth < 768 ? mobileHeight : height);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [height, mobileHeight]);

  return (
    <div
      className="w-full relative flex items-center justify-center overflow-hidden"
      style={{ height: bannerHeight }}
    >
      {video ? (
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src={video}
          autoPlay
          loop
          muted
          playsInline
        />
      ) : image ? (
        <div
          className="absolute inset-0 w-full h-full bg-center bg-cover"
          style={{ backgroundImage: `url(${image})` }}
        />
      ) : null}
      {title && (
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <h1 className="text-white text-3xl md:text-5xl font-bold px-8 py-4 rounded">
            {title}
          </h1>
        </div>
      )}
    </div>
  );
};

export default Banner;
