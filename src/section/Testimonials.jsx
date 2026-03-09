function Testimonials() {

  const reviews = [
    { name: "chamith", text: "Amazing experience! Highly recommended." },
    { name: "dilini", text: "Best travel agency ever." },
    { name: "Amon", text: "The tour was perfectly organized." }
  ];

  return (
    <section className="py-16 bg-gray-50">

      <div className="max-w-5xl mx-auto px-6 text-center">

        <h2 className="text-3xl font-bold mb-10">
          What Our Customers Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {reviews.map((r, index) => (

            <div key={index} className="p-6 bg-white shadow rounded-lg">

              <p className="mb-4">
                "{r.text}"
              </p>

              <h4 className="font-bold">
                {r.name}
              </h4>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Testimonials;