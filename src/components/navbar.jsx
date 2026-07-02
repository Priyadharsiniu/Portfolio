export default function navbar() {
  return (
    <nav className="bg-gray-900 text-white px-8 py-4 flex justify-between items-center fixed w-full top-0 z-50">
      <h1 className="text-2xl font-bold">Portfolio</h1>

      <ul className="hidden md:flex gap-6">
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#experience">Experience</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}