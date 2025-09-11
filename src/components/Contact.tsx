import { FaEnvelope } from "react-icons/fa";

const Contact = () => {
  return (
    <section className="px-10 py-20 text-center">
      <h3 className="text-3xl font-bold mb-6 text-teal-400">Contact</h3>
      <p className="text-gray-300 mb-6">Interested in working together? Let’s connect!</p>
      <a
        href="mailto:alfredbisimwa5@gmail.com"
        className="flex items-center justify-center gap-3 px-6 py-3 bg-teal-400 text-gray-900 rounded-xl font-bold shadow-lg hover:bg-teal-500 transition mx-auto w-max"
      >
        <FaEnvelope /> Email Me
      </a>
    </section>
  );
};

export default Contact;
