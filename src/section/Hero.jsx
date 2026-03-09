function Hero() {
  return (
    <section
      className="h-[90vh] bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1491555103944-7c647fd857e6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHRvdXJpc218ZW58MHx8MHx8fDA%3D')" }}
    >
      <div className="text-center text-white bg-black/40 p-8 rounded-lg">

        <h1 className="text-5xl font-bold mb-4">
          Explore the Sri Lanka
        </h1>

        <p className="text-xl mb-6">
          Discover amazing destinations and unforgettable experiences
        </p>

        <a
          href="/tours"
          className="bg-blue-600 px-6 py-3 rounded text-white hover:bg-blue-700"
        >
          Explore Tours
        </a>

      </div>
    </section>
  );
}

export default Hero;