"use client";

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
    <main className="bg-black text-white min-h-screen overflow-hidden scroll-smooth">
      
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

          <a href="#contact" className="hover:text-gray-400 transition">
            <a href="#projects" className="hover:text-gray-400 transition">
  Projects
</a>
            Contact
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32">
        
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
          className="flex gap-4 mt-10"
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
        </motion.div>

        <div className="flex gap-6 text-3xl mt-12 text-gray-400">
          <FaGithub />
          <FaLinkedin />
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="max-w-5xl mx-auto px-6 py-24"
      >
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold mb-10"
        >
          About Me
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-gray-400 text-lg leading-8"
        >
          I am a Computer Science & Engineering graduate with
          experience in web development, automation, SEO content
          writing, and AI-related technologies. I enjoy building
          modern digital experiences and solving real-world problems
          using technology, creativity, and strategy.
        </motion.p>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="max-w-6xl mx-auto px-6 py-24"
      >
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold mb-16"
        >
          Skills
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="border border-gray-800 p-8 rounded-3xl bg-zinc-900"
          >
            <FaCode className="text-4xl mb-6" />

            <h3 className="text-2xl font-semibold mb-4">
              Development
            </h3>

            <p className="text-gray-400">
              HTML, CSS, JavaScript, FastAPI,
              MongoDB, MySQL, GitHub, VS Code
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="border border-gray-800 p-8 rounded-3xl bg-zinc-900"
          >
            <FaSearch className="text-4xl mb-6" />

            <h3 className="text-2xl font-semibold mb-4">
              SEO & Content
            </h3>

            <p className="text-gray-400">
              SEO Writing, AI SEO, Content Strategy,
              WordPress, Keyword Research
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="border border-gray-800 p-8 rounded-3xl bg-zinc-900"
          >
            <FaRobot className="text-4xl mb-6" />

            <h3 className="text-2xl font-semibold mb-4">
              Automation & AI
            </h3>

            <p className="text-gray-400">
              Web Scraping, Selenium,
              LLM Summarization, APIs, Automation
            </p>
          </motion.div>

        </div>
      </section>
      {/* Projects Section */}
      <section
        id="projects"
        className="max-w-6xl mx-auto px-6 py-24"
      >
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold mb-16"
        >
          Featured Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Project 1 */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="border border-gray-800 rounded-3xl p-8 bg-zinc-900"
          >
            <h3 className="text-2xl font-semibold mb-4">
              Data Science & AI Project
            </h3>

            <p className="text-gray-400 leading-7">
              Built a real-time project involving web scraping,
              LLM summarization, FastAPI integration,
              and database connectivity.
            </p>

            <a
              href="https://github.com/Syed-Mohiuzzaman24"
              target="_blank"
              className="inline-block mt-6 text-white underline"
            >
              View Project
            </a>
          </motion.div>

          {/* Project 2 */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="border border-gray-800 rounded-3xl p-8 bg-zinc-900"
          >
            <h3 className="text-2xl font-semibold mb-4">
              Web Scraping & Automation
            </h3>

            <p className="text-gray-400 leading-7">
              Developed automation workflows using Selenium,
              scraping tools, and browser automation systems.
            </p>

            <a
              href="https://github.com/Syed-Mohiuzzaman24/Edge-Final-Exam"
              target="_blank"
              className="inline-block mt-6 text-white underline"
            >
              View Project
            </a>
          </motion.div>

          {/* Project 3 */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="border border-gray-800 rounded-3xl p-8 bg-zinc-900"
          >
            <h3 className="text-2xl font-semibold mb-4">
              HTML & CSS Landing Pages
            </h3>

            <p className="text-gray-400 leading-7">
              Designed and developed responsive landing pages
              focusing on UI/UX and modern frontend layouts.
            </p>

            <a
              href="https://github.com/Syed-Mohiuzzaman24/Web_"
              target="_blank"
              className="inline-block mt-6 text-white underline"
            >
              View Project
            </a>
          </motion.div>

          {/* Project 4 */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="border border-gray-800 rounded-3xl p-8 bg-zinc-900"
          >
            <h3 className="text-2xl font-semibold mb-4">
              SEO Content Writing
            </h3>

            <p className="text-gray-400 leading-7">
              Working as an SEO Content Writer at Bit Apps,
              creating optimized SaaS and WordPress content.
            </p>

            <a
              href="https://bitapps.pro/"
              target="_blank"
              className="inline-block mt-6 text-white underline"
            >
              Visit Company
            </a>
          </motion.div>

        </div>
      </section>
            {/* Experience Section */}
      <section
        id="experience"
        className="max-w-5xl mx-auto px-6 py-24"
      >
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold mb-16"
        >
          Experience & Leadership
        </motion.h2>

        <div className="space-y-8">

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="border border-gray-800 rounded-3xl p-8 bg-zinc-900"
          >
            <h3 className="text-2xl font-semibold">
              SEO Content Writer — Bit Apps
            </h3>

            <p className="text-gray-400 mt-3">
              Creating SEO-focused SaaS and WordPress content
              optimized for search engines and AI discoverability.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="border border-gray-800 rounded-3xl p-8 bg-zinc-900"
          >
            <h3 className="text-2xl font-semibold">
              Program Coordinator — IEEE Computer Society IIUC
            </h3>

            <p className="text-gray-400 mt-3">
              Organized technical programs, student activities,
              and collaborative community events.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="border border-gray-800 rounded-3xl p-8 bg-zinc-900"
          >
            <h3 className="text-2xl font-semibold">
              Founder & President — 9teens’
            </h3>

            <p className="text-gray-400 mt-3">
              Led branding, operations, and community initiatives
              while managing organizational activities.
            </p>
          </motion.div>

        </div>
      </section>
            {/* Contact Section */}
      <section
        id="contact"
        className="max-w-4xl mx-auto px-6 py-24 text-center"
      >
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold mb-10"
        >
          Contact Me
        </motion.h2>

        <p className="text-gray-400 text-lg mb-10">
          Let’s connect and build something amazing together.
        </p>

        <div className="flex flex-wrap justify-center gap-6">

          <a
            href="mailto:syedshawon24@gmail.com"
            className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:scale-105 transition"
          >
            Email Me
          </a>

          <a
            href="https://github.com/Syed-Mohiuzzaman24"
            target="_blank"
            className="border border-gray-600 px-6 py-3 rounded-full hover:bg-white hover:text-black transition"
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

        </div>
      </section>
    </main>
  );
}