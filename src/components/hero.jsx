import heroImage from "C:/Users/158560/OneDrive - Garrett Advancing Motion/Desktop/React.Js/portfolio/src/assets/Profile.jpg";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-10">

      <img
        src={heroImage}
        alt="Profile"
        className="w-50 h-50 rounded-full shadow-lg"
      />

      <div>
  <h1 className="text-5xl font-bold">
    Hi, I'm Priyadharsini
  </h1>

  <p className="text-xl mt-4 text-gray-600">
    Software Engineer
  </p>

  <div className="mt-6">
    <a
      href="/PRIYADHARSINI U.pdf"
      download
      className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
    >
      Download Resume
    </a>
  </div>
</div>
    </section>
  );
}
