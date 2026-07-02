export default function skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Tailwind CSS",
    "Git",
    "GitHub",
  ];

  return (
    <section id="skills" className="bg-gray-100 py-20 px-10">
      <h2 className="text-4xl font-bold text-center mb-10">
        Skills
      </h2>

      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-white px-6 py-3 rounded-lg shadow"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}