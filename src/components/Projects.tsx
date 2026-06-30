import React from "react";
import { motion } from "framer-motion";
import { FolderGit2, Github } from "lucide-react";

interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
}

const projects: Project[] = [
  {
    title: "FIFA 21 Data Analysis",
    description:
      "Performed data analysis on FIFA 21 player dataset using Python to extract insights on player performance, ratings, and statistics.",
    tech: ["Python", "Pandas", "Matplotlib"],
    github: "https://github.com/azmeraa/FIFA21-Data-Analysis",
  },
  {
    title: "Banking Data Analysis (SQL)",
    description:
      "Developed advanced SQL queries to analyze banking datasets and extract meaningful business insights.",
    tech: ["SQL", "Oracle", "Data Analysis"],
    github: "https://github.com/azmeraa/banking-data-analysis-sql",
  },
];

export function Projects() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center gap-3 mb-10">
          <div className="bg-primary/10 p-3 rounded-xl text-primary">
            <FolderGit2 size={28} />
          </div>
          <h2 className="text-3xl font-bold">Projects</h2>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-muted/30 border border-border/50 rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
            >
              {/* Title */}
              <h3 className="text-xl font-bold mb-3">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground mb-4">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tech.map((item, i) => (
                  <span
                    key={i}
                    className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm text-primary hover:underline"
                >
                  <Github size={16} />
                  GitHub
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
