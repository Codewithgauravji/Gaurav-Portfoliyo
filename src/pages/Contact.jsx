
import { FaGithub, FaLinkedin, FaXTwitter, FaDownload, FaInstagram, FaWhatsapp } from "react-icons/fa6";
import Lottie from "lottie-react";
import contactAnim from "../assets/Contact Us.json"; // Replace with your Lottie animation path

const Contact = () => {
  return (
    <section className="w-full bg-white py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Left: Animation */}
        <div className="w-full md:w-1/2">
          <Lottie animationData={contactAnim} loop className="w-full max-h-[400px]" />
        </div>

        {/* Right: Contact Info */}
        <div className="w-full md:w-1/2 space-y-6">
          <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-sky-500">
          Turning your ideas into impactful digital experiences
          </h2>
          <p className="text-lg text-gray-600">
          Clean code, seamless UI, and full-stack power at your service.
          </p>

          <div className="space-y-3 text-gray-800 font-medium">
            <p>
              <a href="tel:+918979162288" className="text-gray-500">Call or text:</a>{" "}
              <a href="tel:+918979162288" className="bg-gray-100 px-3 py-1 rounded-md">(+91) 8979162288</a>
            </p>
            <p>
              <a href="mailto:gy063355@gmail.com" className="text-gray-500">Email me:</a>{" "}
              <a href="mailto:gy063355@gmail.com" className="bg-gray-100 px-3 py-1 rounded-md">gy063355@gmail.com</a>
            </p>
            <p>
              <span className="text-gray-500">GitHub:</span>{" "}
              <a
                href="https://github.com/Codewithgauravji"
                target="_blank"
                className="bg-gray-100 px-3 py-1 rounded-md inline-flex items-center gap-2 hover:bg-gray-200 transition"
              >
                <FaGithub /> gaurav yadav
              </a>
            </p>
            <p>
              <span className="text-gray-500">LinkedIn:</span>{" "}
              <a
                href="https://www.linkedin.com/in/gaurav-yadav-3b67a828a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                target="_blank"
                className="bg-gray-100 px-3 py-1 rounded-md inline-flex items-center gap-2 hover:bg-gray-200 transition"
              >
                <FaLinkedin /> Gaura Yadav
              </a>
            </p>
            <p>
              <span className="text-gray-500">X.com:</span>{" "}
              <a
                href="https://x.com/GauravYd74311?t=88Vq-V-QmmbIWksRfgYRYg&s=08"
                target="_blank"
                className="bg-gray-100 px-3 py-1 rounded-md inline-flex items-center gap-2 hover:bg-gray-200 transition"
              >
                <FaXTwitter /> @code_with_gaurav
              </a>
            </p>
            <p>
              <span className="text-gray-500">Instagram:</span>{" "}
              <a
                href="https://www.instagram.com/dev_gaurav_yadav_?igsh=MXQwcTAwZG81OHR4Zw=="
                target="_blank"
                className="bg-gray-100 px-3 py-1 rounded-md inline-flex items-center gap-2 hover:bg-gray-200 transition"
              >
                <FaInstagram /> @_dev_gaurav_yadav_
              </a>
            </p>
            <p>
              <span className="text-gray-500">Whatsapp:</span>{" "}
              <a
                href="https://wa.me/918979162288?text= Hello, I am interested in your services."
                target="_blank"
                className="bg-gray-100 px-3 py-1 rounded-md inline-flex items-center gap-2 hover:bg-gray-200 transition"
              >
                <FaWhatsapp /> +91 8979162288
              </a>
            </p>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
