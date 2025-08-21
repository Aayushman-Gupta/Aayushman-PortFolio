import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Mela Safe | Real-Time Stampede Prevention System",
    description:
      "Designed and implemented a scalable system capable of handling 100,000+ individuals by integrating pathfinding algorithms (A*, Dijkstra) and LSTM-based crowd movement prediction. Achieved up to 40% congestion reduction in simulations with modular, fault-tolerant backend built using Django & Python.",
    github: "https://github.com/Aayushman-Gupta/MelaSafe.git",
    live: "https://drive.google.com/file/d/101Uo14rQ4nafiCRD_BJGvm6452Xab3VA/view",
  },
  {
    title: "Multithreaded Stock Price Simulator",
    description:
      "Developed a C++ producer-consumer simulator where multiple threads generate and process live stock price updates in real-time. Implemented thread-safe queues using mutexes and condition variables, achieving 100% race-free execution and improving performance by 40% compared to naive synchronization.",
    github: "https://github.com/Aayushman-Gupta/Multithreaded-Stock-Price-Simulator",
    live: "https://drive.google.com/file/d/1V9QUwxdLmY8WcyA_tYomKpzDWsiIS_0m/view",
  },
  {
    title: "TrainMe | Scalable Full-Stack Course Selling Platform",
    description:
      "Built with React.js, Django, and PostgreSQL, TrainMe supports 1000+ concurrent users with minimal latency. Features include secure Stripe-based payments, advanced filtering, categorization, and keyword search, improving course discovery speed by 60%. Managed 10K+ relational records with normalized schema design.",
    github: "https://github.com/Aayushman-Gupta/TrainMe.git",
    live: "https://trainme-live-demo-link.com", // Replace with actual if hosted
  },
];

function Projects() {
  return (
    <section className="min-h-screen py-20 px-6 bg-[#0f0f0f] text-white">
      <motion.h2
        className="text-4xl font-bold text-center mb-14"
        initial={{ y: -40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        My Projects
      </motion.h2>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="bg-[#1a1a1a] border border-gray-800 rounded-xl p-6 hover:border-teal-400 transition duration-300 shadow-md"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
          >
            <h3 className="text-2xl font-semibold mb-3 text-teal-300">{project.title}</h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-5">
              {project.description}
            </p>

            <div className="flex gap-4">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-600 rounded-md hover:border-white transition"
              >
                <FaGithub /> GitHub
              </a>
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 text-sm bg-teal-600 text-white rounded-md hover:bg-teal-700 transition"
              >
                <FaExternalLinkAlt /> Live Demo
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
