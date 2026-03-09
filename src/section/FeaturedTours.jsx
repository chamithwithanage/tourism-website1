function FeaturedTours() {

  const tours = [
    { name: "Gall Tour", price: "LKR 44500", image: "https://lh3.googleusercontent.com/gps-cs-s/AHVAweoxSAn6VKI_WTJh_3D_OeS5h_tFpcDmjAiuTFxOlka-WMWXpMn14rILp7NRvQw8KrdlcrsR8jykn2ojHrTIPg2lRHOWpRNvCTz1vv8Ci05qSSni3DgbG20DqHdtpOGI_Wna1eng=s680-w680-h510-rw" },
    { name: "Arugambay Adventure", price: "LKR 23000", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmqld72gj-uOEtiQzFXAtJO1yP8kiCz3nVLg&s" },
    { name: "Kandy Explorer", price: "LKR 67000", image: "https://media.istockphoto.com/id/1219670790/photo/world-heritage-kandy-city-sri-lanka.jpg?s=612x612&w=0&k=20&c=E9vfKVSGDlt1xyz83JK0fIMinm5s71Kn0UbHCINbebY=" }
  ];

  return (
    <section className="py-16">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-center mb-10">
          Featured Tour Packages
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {tours.map((tour, index) => (

            <div key={index} className="shadow rounded-lg overflow-hidden hover:shadow-lg">

              <img
                src={tour.image}
                alt={tour.name}
                className="h-60 w-full object-cover"
              />

              <div className="p-4">

                <h3 className="text-xl font-semibold">
                  {tour.name}
                </h3>

                <p className="text-blue-600 font-bold">
                  {tour.price}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default FeaturedTours;