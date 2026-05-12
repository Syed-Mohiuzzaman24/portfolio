"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaCode,
  FaSearch,
  FaRobot,
} from "react-icons/fa";

export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen overflow-hidden">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-6 border-b border-gray-800 sticky top-0 bg-black z-50">
        <h1 className="text-2xl font-bold">Shawon.</h1>

        <div className="flex gap-6 text-sm">
          <a href="#about" className="hover:text-gray-400 transition">
            About
          </a>

          <a href="#skills" className="hover:text-gray-400 transition">
            Skills
          </a>

          <a href="#projects" className="hover:text-gray-400 transition">
            Projects
          </a>

          <a href="#contact" className="hover:text-gray-400 transition">
            Contact
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32">

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-10"
        >
          <Image
            src="/profile.jpg"
            alt="Syed Mohiuzzaman"
            width={180}
            height={180}
            className="rounded-full border-4 border-gray-700 shadow-2xl"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl font-bold leading-tight"
        >
          Syed <br /> Mohiuzzaman
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-400 text-xl mt-6 max-w-2xl"
        >
          CSE Graduate • Developer • SEO Content Writer •
          Automation & AI Enthusiast
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex gap-4 mt-10 flex-wrap justify-center"
        >
          <a
            href="https://github.com/Syed-Mohiuzzaman24"
            target="_blank"
            className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:scale-105 transition"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/syed-mohiuzzaman-90a260220/"
            target="_blank"
            className="border border-gray-600 px-6 py-3 rounded-full hover:bg-white hover:text-black transition"
          >
            LinkedIn
          </a>

          <a
            href="/resume.pdf"
            download
            className="border border-gray-600 px-6 py-3 rounded-full hover:bg-white hover:text-black transition"
          >
            Download Resume
          </a>
        </motion.div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="max-w-5xl mx-auto px-6 py-24"
      >
        <h2 className="text-4xl font-bold mb-10">
          About Me
        </h2>

        <p className="text-gray-400 text-lg leading-8">
          I am a Computer Science & Engineering graduate with
          experience in web development, automation, SEO content
          writing, and AI-related technologies.
        </p>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="max-w-6xl mx-auto px-6 py-24"
      >
        <h2 className="text-4xl font-bold mb-16">
          Skills
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="border border-gray-800 p-8 rounded-3xl bg-zinc-900">
            <FaCode className="text-4xl mb-6" />

            <h3 className="text-2xl font-semibold mb-4">
              Development
            </h3>

            <p className="text-gray-400">
              HTML, CSS, JavaScript, FastAPI,
              MongoDB, MySQL, GitHub
            </p>
          </div>

          <div className="border border-gray-800 p-8 rounded-3xl bg-zinc-900">
            <FaSearch className="text-4xl mb-6" />

            <h3 className="text-2xl font-semibold mb-4">
              SEO & Content
            </h3>

            <p className="text-gray-400">
              SEO Writing, AI SEO,
              WordPress, Keyword Research
            </p>
          </div>

          <div className="border border-gray-800 p-8 rounded-3xl bg-zinc-900">
            <FaRobot className="text-4xl mb-6" />

            <h3 className="text-2xl font-semibold mb-4">
              Automation & AI
            </h3>

            <p className="text-gray-400">
              Selenium, APIs,
              LLM Summarization
            </p>
          </div>

        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="max-w-6xl mx-auto px-6 py-24"
      >
        <h2 className="text-4xl font-bold mb-16">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="border border-gray-800 rounded-3xl p-8 bg-zinc-900">
            <h3 className="text-2xl font-semibold mb-4">
              Web Scraping & Automation
            </h3>

            <p className="text-gray-400">
              Selenium automation and scraping systems.
            </p>
          </div>

          <div className="border border-gray-800 rounded-3xl p-8 bg-zinc-900">
            <h3 className="text-2xl font-semibold mb-4">
              SEO Content Writing
            </h3>

            <p className="text-gray-400">
              SEO optimized SaaS and WordPress content.
            </p>
          </div>

        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="max-w-4xl mx-auto px-6 py-24 text-center"
      >
        <h2 className="text-4xl font-bold mb-10">
          Contact Me
        </h2>

        <p className="text-gray-400 mb-8">
          Let’s build something amazing together.
        </p>

        <a
          href="mailto:syedshawon24@gmail.com"
          className="bg-white text-black px-6 py-3 rounded-full font-semibold"
        >
          Email Me
        </a>
      </section>

    </main>
  );
}