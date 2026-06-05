import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Banner from "../Components/Banner";
import estateData from "../Data/Estate.json";
import useTitle from "../Hooks/useTitle";

import AOS from "aos";
import "aos/dist/aos.css";
import "animate.css";

const Home = () => {
  useTitle("LuxeNest | Home");

  const [estates, setEstates] = useState([]);

  useEffect(() => {
    setEstates(estateData);

    AOS.init({
      duration: 1200,
      once: true,
    });
  }, []);

  return (
    <>
      <Banner />

      <section className="max-w-7xl mx-auto py-16 px-6">
        <h2 className="text-4xl font-bold text-center mb-4 animate__animated animate__fadeInDown">
          Residential Estates
        </h2>

        <p className="text-center text-gray-500 mb-12 animate__animated animate__fadeInUp">
          Explore premium residential properties for sale and rent.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {estates.map((estate) => (
            <div
              key={estate.id}
              data-aos="zoom-in"
              className="card bg-base-100 shadow-xl hover:shadow-2xl transition duration-300"
            >
              <figure>
                <img
                  src={estate.image}
                  alt={estate.estate_title}
                  className="h-64 w-full object-cover"
                />
              </figure>

              <div className="card-body">
                <h2 className="card-title">
                  {estate.estate_title}
                </h2>

                <p className="text-gray-600">
                  {estate.description}
                </p>

                <p>
                  <strong>Category:</strong>{" "}
                  {estate.segment_name}
                </p>

                <p>
                  <strong>Location:</strong>{" "}
                  {estate.location}
                </p>

                <p>
                  <strong>Area:</strong>{" "}
                  {estate.area}
                </p>

                <p>
                  <strong>Price:</strong>{" "}
                  <span className="text-green-600 font-bold">
                    {estate.price}
                  </span>
                </p>

                <p>
                  <strong>Status:</strong>

                  <span
                    className={`ml-2 badge ${
                      estate.status === "sale"
                        ? "badge-success"
                        : "badge-info"
                    }`}
                  >
                    {estate.status}
                  </span>
                </p>

                <div className="card-actions justify-end mt-4">
                  <Link
                    to={`/estate/${estate.id}`}
                    className="btn btn-warning hover:scale-105 transition duration-300"
                  >
                    View Property
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Home;
