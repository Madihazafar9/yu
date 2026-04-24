import Image from "next/image";

export default function Home() {
  return (
    <div className="container mx-auto px-6 py-12 space-y-24">
      {/* Hero Section */}
      <section className="flex flex-col items-center text-center gap-6">
        <Image
          src="/profile.jpg"
          alt="madiha"
          width={160}
          height={160}
          className="rounded-full shadow-lg"
        />
        <h2 className="text-4xl font-extrabold text-blue-700">Hi, I’m madiha 👋</h2>
        <p className="text-gray-600 max-w-2xl">
          I’m a passionate developer learning Next.js and Tailwind CSS.  
          I love creating clean and modern web applications.
        </p>
      </section>

      {/* About Section */}
      <section id="about" className="space-y-4">
        <h3 className="text-2xl font-bold text-gray-800">About Me</h3>
        <p className="text-gray-600">
          I enjoy building user-friendly websites and exploring new technologies.  
          My goal is to become a full-stack developer and create impactful projects.
        </p>
      </section>

      {/* Projects Section */}
      <section id="projects" className="space-y-4">
        <h3 className="text-2xl font-bold text-gray-800">Projects</h3>
        <ul className="grid md:grid-cols-2 gap-6">
          <li className="p-6 border rounded-xl shadow-sm hover:shadow-md transition">
            <h4 className="font-bold text-lg">Clean Setup</h4>
            <p className="text-gray-600">A minimal Next.js + Tailwind starter project.</p>
          </li>
          <li className="p-6 border rounded-xl shadow-sm hover:shadow-md transition">
            <h4 className="font-bold text-lg">portfolio Website</h4>
            <p className="text-gray-600">This personal portfolio you are viewing now!</p>
          </li>
        </ul>
      </section>

      {/* Contact Section */}
      <section id="contact" className="space-y-4 text-center">
        <h3 className="text-2xl font-bold text-gray-800">Contact</h3>
        <p className="text-gray-600">
          Feel free to reach out at <a href="mailto:falak@example.com" className="text-blue-600 underline">falak@example.com</a>
        </p>
      </section>
    </div>
  );
}