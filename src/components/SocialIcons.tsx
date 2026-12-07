import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import { useEffect, useRef } from "react";
import HoverLinks from "./HoverLinks";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SocialIcons = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const social = document.getElementById("social") as HTMLElement;
    const cleanups: Array<() => void> = [];

    social.querySelectorAll("span").forEach((item) => {
      const elem = item as HTMLElement;
      const link = elem.querySelector("a") as HTMLElement;

      const rect = elem.getBoundingClientRect();
      let mouseX = rect.width / 2;
      let mouseY = rect.height / 2;
      let currentX = 0;
      let currentY = 0;
      let rafId = 0;

      const updatePosition = () => {
        currentX += (mouseX - currentX) * 0.1;
        currentY += (mouseY - currentY) * 0.1;

        link.style.setProperty("--siLeft", `${currentX}px`);
        link.style.setProperty("--siTop", `${currentY}px`);

        rafId = requestAnimationFrame(updatePosition);
      };

      const onMouseMove = (e: MouseEvent) => {
        const r = elem.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;

        if (x < 40 && x > 10 && y < 40 && y > 5) {
          mouseX = x;
          mouseY = y;
        } else {
          mouseX = r.width / 2;
          mouseY = r.height / 2;
        }
      };

      document.addEventListener("mousemove", onMouseMove);
      updatePosition();

      cleanups.push(() => {
        document.removeEventListener("mousemove", onMouseMove);
        cancelAnimationFrame(rafId);
      });
    });

    const hideTrigger = ScrollTrigger.create({
      trigger: ".work-section",
      start: "top 65%",
      endTrigger: ".contact-section",
      end: "top 65%",
      onEnter: () => sectionRef.current?.classList.add("icons-hidden"),
      onLeave: () => sectionRef.current?.classList.remove("icons-hidden"),
      onEnterBack: () => sectionRef.current?.classList.add("icons-hidden"),
      onLeaveBack: () => sectionRef.current?.classList.remove("icons-hidden"),
    });

    return () => {
      cleanups.forEach((fn) => fn());
      hideTrigger.kill();
    };
  }, []);

  return (
    <div className="icons-section" ref={sectionRef}>
      <div className="social-icons" data-cursor="icons" id="social">
        <span>
          <a
            href="https://github.com/vaidusdp"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
          >
            <FaGithub />
          </a>
        </span>
        <span>
          <a
            href="https://www.linkedin.com/in/vaidus-sst"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
          >
            <FaLinkedinIn />
          </a>
        </span>
        <span>
          <a
            href="https://leetcode.com/u/vaizus"
            target="_blank"
            rel="noreferrer"
            aria-label="LeetCode profile"
          >
            <SiLeetcode />
          </a>
        </span>
      </div>
      <a
        className="resume-button"
        href="https://drive.google.com/file/d/1TjWjrqxzN3ExIHhF5gffkQrorW23c9Xe/view"
        target="_blank"
        rel="noreferrer"
        aria-label="Open Resume in Google Drive"
      >
        <HoverLinks text="RESUME" />
        <span>
          <TbNotes />
        </span>
      </a>
    </div>
  );
};

export default SocialIcons;
