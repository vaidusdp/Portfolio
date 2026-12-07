import "./styles/Work.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MdArrowOutward, MdBlock } from "react-icons/md";
import { FaGithub } from "react-icons/fa6";

gsap.registerPlugin(useGSAP);

interface Project {
  name: string;
  category: string;
  status: "COMPLETED" | "IN PROGRESS";
  tools: string[];
  description: string;
  highlights: string[];
  githubUrl?: string;
  githubBlockedReason?: string;
  liveUrl?: string;
  liveBlockedReason?: string;
}

const projects: Project[] = [
  {
    name: "VidVerse",
    category: "Full-stack Video Streaming Platform",
    status: "COMPLETED",
    tools: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "Tailwind CSS",
      "Cloudinary",
    ],
    description:
      "Built a full-stack video streaming platform with video uploads, streaming, playlists, subscriptions, likes, comments and search.",
    highlights: [
      "JWT access & refresh token auth, HTTP-only cookies & protected routes",
      "MongoDB aggregation pipelines for channel analytics",
      "Multer & Cloudinary media uploads",
    ],
    githubUrl: "https://github.com/vaidusdp/VidVerse",
    liveUrl: "https://vid-verse-tau.vercel.app",
  },
  {
    name: "MediaForge",
    category: "Media Optimization Platform",
    status: "COMPLETED",
    tools: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Cloudinary",
      "Clerk",
    ],
    description:
      "Built a media optimization platform for video compression and automated image resizing for social media.",
    highlights: [
      "Cloudinary video compression, previews & image transformations",
      "Clerk authentication with Prisma & PostgreSQL dashboards",
      "Video uploads up to 70MB",
    ],
    githubUrl: "https://github.com/vaidusdp/mediaforge",
    liveUrl: "https://media-forge-x.vercel.app",
  },
  {
    name: "Sentinel",
    category: "API Gateway",
    status: "COMPLETED",
    tools: ["TypeScript", "Node.js", "Express.js", "PostgreSQL", "Prisma"],
    description:
      "Developed an API gateway that authenticates, validates, rate-limits and securely routes requests to downstream APIs.",
    highlights: [
      "API key authentication & reverse proxy (method, header, query, body forwarding)",
      "PostgreSQL credential management & request rate limiting",
    ],
    githubUrl: "https://github.com/vaidusdp/Sentinel",
    liveBlockedReason: "API Only",
  },
  {
    name: "Chronos",
    category: "Distributed Job Scheduler",
    status: "IN PROGRESS",
    tools: ["Go", "Docker", "Terraform", "Ansible", "AWS"],
    description:
      "Building a job scheduling system in Go while exploring asynchronous processing, caching, resiliency and infrastructure automation.",
    highlights: [
      "Asynchronous task scheduling, caching, and resiliency in Go",
      "Containerized with Docker and provisioned via Terraform & Ansible on AWS",
    ],
    githubUrl: "https://github.com/vaidusdp/chronos",
    liveBlockedReason: "In Progress",
  },
  {
    name: "Ask a Repo",
    category: "AI / Developer Tools",
    status: "IN PROGRESS",
    tools: ["Python", "FastAPI", "RAG", "LLM APIs"],
    description:
      "Building a retrieval-augmented generation service that answers natural-language questions about GitHub repositories using retrieved source-code context.",
    highlights: [
      "Repository ingestion, code chunking & embeddings",
      "Semantic retrieval & LLM-powered grounded answers",
    ],
    githubBlockedReason: "Private Repo",
    liveBlockedReason: "In Progress",
  },
];

const Work = () => {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1025px)", () => {
      function getTranslateX() {
        const box = document.getElementsByClassName("work-box");
        const container = document.querySelector(".work-container");
        if (!box.length || !container || !box[0].parentElement) return 0;
        const rectLeft = container.getBoundingClientRect().left;
        const rect = box[0].getBoundingClientRect();
        const parentWidth = box[0].parentElement.getBoundingClientRect().width;
        const padding =
          parseInt(window.getComputedStyle(box[0]).paddingLeft || "0", 10) / 2;
        return Math.max(
          0,
          rect.width * box.length - (rectLeft + parentWidth) + padding
        );
      }

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".work-section",
          start: "top top",
          end: () => `+=${getTranslateX()}`,
          scrub: true,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          id: "work",
        },
      });

      timeline.to(".work-flex", {
        x: () => -getTranslateX(),
        ease: "none",
      });

      return () => {
        timeline.kill();
        ScrollTrigger.getById("work")?.kill();
      };
    });

    return () => mm.revert();
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          Selected <span>Projects</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={project.name}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <span
                      className={`work-status ${
                        project.status === "COMPLETED"
                          ? "work-status-done"
                          : "work-status-wip"
                      }`}
                    >
                      {project.status}
                    </span>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <p className="work-desc">{project.description}</p>
                {project.highlights.length > 0 && (
                  <ul className="work-highlights">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                <h4>Tech Stack</h4>
                <div className="work-stack-list">
                  {project.tools.map((tool) => (
                    <span className="work-stack-tag" key={tool}>
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
              <div className="work-links" data-cursor="disable">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="work-btn"
                  >
                    <FaGithub />
                    <span>GitHub</span>
                    <MdArrowOutward />
                  </a>
                ) : (
                  <span
                    className="work-btn work-btn-blocked"
                    aria-disabled="true"
                    title={project.githubBlockedReason || "Private Repo"}
                  >
                    <FaGithub />
                    <span>
                      GitHub ({project.githubBlockedReason || "Private"})
                    </span>
                  </span>
                )}
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="work-btn work-btn-live"
                  >
                    <span>Live</span>
                    <MdArrowOutward />
                  </a>
                ) : (
                  <span
                    className="work-btn work-btn-blocked"
                    aria-disabled="true"
                    title={project.liveBlockedReason || "Unavailable"}
                  >
                    <MdBlock />
                    <span>Live ({project.liveBlockedReason})</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
