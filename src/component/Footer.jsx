import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8">

      <div className="max-w-7xl mx-auto px-6 text-center">

        <p className="mb-4">
          © 2026 TravelSite. All Rights Reserved
        </p>

        <div className="flex justify-center gap-6 text-xl">

          <FaFacebook />
          <FaInstagram />
          <FaTwitter />

        </div>

      </div>

    </footer>
  );
}

export default Footer;