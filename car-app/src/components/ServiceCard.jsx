import { ArrowRight } from "lucide-react";
import { useState } from "react";

const ServiceCard = ({ title, description, icon, imageSrc }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style=
      {{
        backgroundImage: `url(${imageSrc})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      className="min-h-[430px] relative overflow-hidden cursor-pointer 
                 transition-all duration-500 hover:border border-white rounded-lg"
    >
      {/* Top Title */}
      <div className="bg-gradient-to-b from-zinc-950 py-7 px-7">
        <h2 className="text-5xl text-white">{title}</h2>
      </div>

      {/* Hover Overlay */}
      <div
        className=
                  {
                  `absolute inset-0 flex flex-col justify-center items-center 
                    bg-gradient-to-b from-zinc-950/90 to-transparent px-8 
                    transition-opacity duration-500 
                    ${isHovered ? "opacity-100" : "opacity-0"}`
                  }
      >
        <div className="mb-3">{icon}</div>
        <p className="text-center text-white">{description}</p>
      </div>

      {/* Bottom Button */}
      <div
        className="absolute bottom-0 py-7 px-7 flex min-w-full justify-end 
                   bg-gradient-to-t from-zinc-950 to-transparent"
      >
        <div
          className="h-16 w-16 flex justify-center items-center bg-zinc-100 
                     rounded-full cursor-pointer hover:bg-sky-200 
                     transition-all duration-300 ease-out hover:-translate-y-1"
        >
          <ArrowRight className="text-zinc-800 -rotate-45 transition" />
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
