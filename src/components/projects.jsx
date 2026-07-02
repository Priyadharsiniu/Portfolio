export default function Projects() {
  const projects = [
    {
      title: "Job Portal System",
      description:
        "Interactive platform between recruiters and candidates.",
      link: "https://new-angular-jobsphere-2.onrender.com/home",
      tech: "Angular, Spring Boot, MySQL"
    },
    {
      title: "Weather App",
      description: "Weather application using API.",
      tech: "React, API"
    },
    {
      title: "Todo App",
      description: "Task management application.",
      tech: "React, JavaScript"
    }
  ];

  return (
    <section id="projects" className="py-20 px-10">
      <h2 className="text-4xl font-bold text-center mb-10">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition"
          >
            <h3 className="text-2xl font-bold mb-3">
              {project.title}
            </h3>

            <p className="text-gray-600 mb-4">
              {project.description}
            </p>

            <p className="text-sm text-blue-600 mb-4">
              {project.tech}
            </p>

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Click 
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}