export default function contact() {
  return (
    <section
      id="contact"
      className="bg-gray-100 py-20 px-10 text-center"
    >
      <h2 className="text-4xl font-bold mb-6">
        Contact Me
      </h2>

      <p>Email: priyadharsini@example.com</p>

      <div className="mt-4 flex justify-center gap-6">
        <a
          href="https://github.com/"
          className="text-blue-600"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/priyadharsini-u-a6a528270/"
          className="text-blue-600"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}