import Image from "next/image";

const Hero = () => {
  return (
    <section className="flex flex-col md:flex-row items-center gap-6 py-16 fade-in">
      <div className="flex-1">
        <h1 className="text-4xl font-bold text-primary mb-4">
          Welcome to My Modern Site
        </h1>
        <p className="text-lg mb-6">
          Built with Next.js 15, TypeScript, and Tailwind CSS.
        </p>
        <button className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
          Get Started
        </button>
      </div>
      <div className="flex-1">
        <Image
          src="/meri.jpg"
          alt="Meri"
          width={500}
          height={400}
          className="rounded-lg shadow-lg hover:scale-105 transition-transform"
        />
      </div>
    </section>
  );
};

export default Hero;
