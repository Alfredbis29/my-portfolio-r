const Hero = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-center text-center md:text-left pt-32 px-10">
      <div className="md:w-1/2">
        <h2 className="text-4xl md:text-6xl font-bold mb-4">
          Hi, I’m <span className="text-teal-400">Alfred</span>
        </h2>
        <p className="text-lg text-gray-300 mb-6">
          A passionate <span className="text-teal-400">Frontend Developer</span> with expertise in
          React, TypeScript, Ruby on Rails, and modern UI frameworks. I love building fast,
          intuitive, and user-friendly applications.
        </p>
        <button className="px-6 py-3 bg-teal-400 text-gray-900 font-bold rounded-xl shadow-lg hover:bg-teal-500 transition">
          Hire Me
        </button>
      </div>
      <div className="md:w-1/2 flex justify-center mt-10 md:mt-0">
        <img
          src="https://via.placeholder.com/300"
          alt="Alfred portrait"
          className="rounded-full border-4 border-teal-400 shadow-lg"
        />
      </div>
    </section>
  );
};

export default Hero;
