import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const whatCategories = [
  {
    num: "01",
    title: "FULL-STACK DEVELOPMENT",
    subtitle: "End-to-End Web Applications",
    description:
      "Building end-to-end applications using React, Next.js, Node.js and databases.",
    tags: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "MongoDB"],
  },
  {
    num: "02",
    title: "BACKEND ENGINEERING",
    subtitle: "APIs, Auth & Proxies",
    description:
      "Designing REST APIs, authentication systems, API gateways and reverse proxies.",
    tags: ["Express.js", "FastAPI", "REST APIs", "API Gateway", "JWT", "Rate Limiting"],
  },
  {
    num: "03",
    title: "SYSTEMS ENGINEERING",
    subtitle: "Distributed Systems & Infra",
    description:
      "Exploring distributed systems, asynchronous processing, caching and infrastructure.",
    tags: ["Go", "Docker", "AWS", "Terraform", "Ansible", "Caching"],
  },
  {
    num: "04",
    title: "APPLIED AI",
    subtitle: "RAG & Code Intelligence",
    description:
      "Exploring RAG systems, repository intelligence and LLM integrations.",
    tags: ["Python", "RAG", "LLM APIs", "Embeddings", "Semantic Retrieval"],
  },
];

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    if (ScrollTrigger.isTouch) {
      containerRef.current.forEach((container) => {
        if (container) {
          container.classList.remove("what-noTouch");
          const onClick = () => handleClick(container);
          container.addEventListener("click", onClick);
          cleanups.push(() => container.removeEventListener("click", onClick));
        }
      });
    }
    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);
  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>
          {whatCategories.map((item, idx) => (
            <div
              key={item.num}
              className="what-content what-noTouch"
              ref={(el) => setRef(el, idx)}
            >
              <div className="what-border1">
                <svg height="100%">
                  {idx === 0 && (
                    <line
                      x1="0"
                      y1="0"
                      x2="100%"
                      y2="0"
                      stroke="white"
                      strokeWidth="2"
                      strokeDasharray="6,6"
                    />
                  )}
                  <line
                    x1="0"
                    y1="100%"
                    x2="100%"
                    y2="100%"
                    stroke="white"
                    strokeWidth="2"
                    strokeDasharray="6,6"
                  />
                </svg>
              </div>
              <div className="what-corner"></div>
              <div className="what-content-in">
                <h4>
                  {item.num} — {item.subtitle}
                </h4>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="what-content-flex">
                  {item.tags.map((tag) => (
                    <div className="what-tags" key={tag}>
                      {tag}
                    </div>
                  ))}
                </div>
                <div className="what-arrow"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);

    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}
