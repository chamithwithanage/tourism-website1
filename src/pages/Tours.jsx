
import { tours } from "../data/tours";
import { Link } from "react-router-dom";

function TourPackages() {

  return (

    <div className="max-w-7xl mx-auto px-6 py-12">

      <h1 className="text-4xl font-bold text-center mb-10">
        Tour Packages
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {tours.map((tour) => (

          <div
            key={tour.id}
            className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
          >

            <img
              src={tour.image}
              alt={tour.name}
              className="w-full h-56 object-cover"
            />

            <div className="p-5">

              <h2 className="text-xl font-semibold mb-2">
                {tour.name}
              </h2>

              <p className="text-gray-500 text-sm mb-1">
                Duration: {tour.duration}
              </p>

              <p className="text-blue-600 font-bold mb-2">
                {tour.price}
              </p>

              <p className="text-gray-600 mb-4">
                {tour.description}
              </p>

              <Link
                to={`/tours/${tour.id}`}
                className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
              >
                View Details
              </Link>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}

export default TourPackages;