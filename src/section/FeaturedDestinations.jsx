function FeaturedDestinations() {

  const destinations = [
    { name: "Galle", image: "https://media.istockphoto.com/id/1809403899/photo/famous-fort-galle-lighthouse-at-sunset-sri-lanka.jpg?s=612x612&w=0&k=20&c=lPYZMqJ_L90bpSPz_aRvJFvDa-Bvl2wZCiu7_5P_z_M=" },
    { name: "Arugambe", image: "https://media.istockphoto.com/id/1352227900/photo/tropical-beach-in-sri-lanka-with-boats-from-above.jpg?s=612x612&w=0&k=20&c=XkgwoCnftLeJ0JbR6wer9HJ83GdF3EXwmJSdjh-hX5s=" },
    { name: "Kandy", image: "https://thumbs.dreamstime.com/b/temple-sacred-tooth-relic-kandy-sri-lanka-located-royal-palace-complex-former-kingdom-which-houses-89794847.jpg" }
  ];

  return (
    <section className="py-16 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-center mb-10">
          Featured Destinations
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {destinations.map((d, index) => (

            <div key={index} className="rounded-lg overflow-hidden shadow hover:shadow-lg">

              <img
                src={d.image}
                alt={d.name}
                className="h-60 w-full object-cover"
              />

              <div className="p-4 text-center">

                <h3 className="text-xl font-semibold">
                  {d.name}
                </h3>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default FeaturedDestinations;