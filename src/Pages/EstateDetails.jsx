import { useParams } from "react-router-dom";
import estateData from "../Data/Estate.json";

const EstateDetails = () => {
  const { id } = useParams();

  const estate = estateData.find(
    (item) => item.id === parseInt(id)
  );

  if (!estate) {
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl font-bold text-red-500">
          Estate Not Found
        </h2>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="card bg-base-100 shadow-2xl">

        {/* Image */}
        <figure>
          <img
            src={estate.image}
            alt={estate.estate_title}
            className="w-full h-[500px] object-cover"
          />
        </figure>

        {/* Content */}
        <div className="card-body">

          <h1 className="text-4xl font-bold">
            {estate.estate_title}
          </h1>

          <p className="text-gray-600 text-lg">
            {estate.description}
          </p>

          {/* Details */}
          <div className="grid md:grid-cols-2 gap-4 mt-6">

            <p>
              <strong>ID:</strong> {estate.id}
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
              <strong>Status:</strong>{" "}
              <span
                className={`badge ${
                  estate.status === "sale"
                    ? "badge-success"
                    : "badge-info"
                }`}
              >
                {estate.status}
              </span>
            </p>

          </div>

          {/* Facilities */}
          <div className="mt-8">
            <h3 className="text-2xl font-bold mb-4">
              Facilities
            </h3>

            <div className="grid md:grid-cols-2 gap-3">
              {estate.facilities?.map((facility, index) => (
                <div
                  key={index}
                  className="bg-base-200 p-3 rounded-lg shadow"
                >
                  ✅ {facility}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default EstateDetails;
