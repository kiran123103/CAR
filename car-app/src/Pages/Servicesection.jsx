import { MoveRight } from "lucide-react";
import { Link } from "react-router-dom";
import ServiceCard from "../components/ServiceCard";
import Products from "../components/Products";

const Servicesection = () => {
  return (
    <section className="py-20 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl flex items-center gap-2 
              bg-zinc-800/70 py-2 px-1 text-transparent bg-gradient-to-tr 
              bg-clip-text from-zinc-300 to-zinc-700">
              Our Premium Fleet & <br /> Services
            </h2>

            <p className="text-white max-w-lg mt-4">
              Discover the perfect vehicle for your needs, backed by
              unparalleled service and support.
            </p>
          </div>

          <Link
            to="/fleet"
            className="mt-4 sm:mt-0 flex items-center text-sky-500 hover:text-sky-400 transition-colors"
          >
            View All Cars <MoveRight className="ml-1 h-4 w-4" />
          </Link>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:px-16">
          {Products.map((service) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.description}
              imageSrc={service.image}
              icon={service.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Servicesection;
