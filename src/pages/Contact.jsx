import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">

      {/* Page Title */}
      <h1 className="text-4xl font-bold text-center mb-12">
        Contact Us
      </h1>

      <div className="grid md:grid-cols-2 gap-12">

        {/* Contact Form */}
        <div>

          <h2 className="text-2xl font-semibold mb-6">
            Send Us a Message
          </h2>

          <form className="space-y-4">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="text"
              placeholder="Subject"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>

            <button
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Send Message
            </button>

          </form>

        </div>


       
        <div>

          <h2 className="text-2xl font-semibold mb-6">
            Contact Information
          </h2>

          <p className="text-gray-600 mb-4">
            Have questions about tours or destinations? Contact us and our team will help you plan your perfect trip.
          </p>

          <div className="space-y-3 text-gray-700">

            <p>
              📍 Address: piyasewana,vilpita,akuressa
            </p>

            <p>
              📞 Phone: +94705047261
            </p>

            <p>
              📧 Email: chamithmiuran@gmail.com
            </p>

          </div>

          
          <div className="flex gap-4 mt-6 text-2xl text-blue-600">

            <a href="#">
              <FaFacebook />
            </a>

            <a href="#">
              <FaInstagram />
            </a>

            <a href="#">
              <FaTwitter />
            </a>

          </div>

        </div>

      </div>

      
      <div className="mt-16">

        <h2 className="text-2xl font-semibold mb-6 text-center">
          Our Location
        </h2>

        <iframe
          title="map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126743.63146293063!2d79.773803!3d6.927079!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2591b6e0f6f01%3A0x94a5d1f6d8fce4f0!2sColombo!5e0!3m2!1sen!2slk!4v1690000000000"
          className="w-full h-96 rounded-lg border"
          loading="lazy"
        ></iframe>

      </div>

    </div>
  );
}

export default Contact;