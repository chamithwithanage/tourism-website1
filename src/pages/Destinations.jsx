import { destinations } from "../data/destinations";

function Destinations() {
  return (

    <div className="max-w-6xl mx-auto p-8">

      <h2 className="text-3xl font-bold mb-6">
        Popular Destinations
      </h2>

      <div className="grid md:grid-cols-3 gap-6">

        {destinations.map((item) => (

          <div key={item.id} className="shadow rounded-lg">

            <img
              src={item.image}
              alt={item.name}
              className="h-60 w-full object-cover"
            />

            <div className="p-4">

              <h3 className="text-xl font-semibold">
                {item.name}
              </h3>

              <p className="text-gray-600">
                {item.description}
              </p>

              <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded">
                View Details
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>

  );
}

export default Destinations;