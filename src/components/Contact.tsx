import { useState } from "react";
import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const EMAIL = "vaidus2608m@gmail.com";
const PHONE = "+91 7210510000";
const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&to=${EMAIL}`;

const Contact = () => {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(
    null
  );

  const copyText = (text: string, field: "email" | "phone") => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((prev) => (prev === field ? null : prev));
    }, 2000);
  };

  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Let&apos;s Connect</h3>
        <p className="contact-sub">
          Always interested in connecting with developers, engineers and people
          building interesting technology.
        </p>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a
                href={GMAIL_COMPOSE_URL}
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                onClick={() => copyText(EMAIL, "email")}
              >
                {EMAIL}
              </a>
              {copiedField === "email" && (
                <span className="contact-copied">Copied!</span>
              )}
            </p>
            <h4>Phone</h4>
            <p>
              <a
                href={`tel:${PHONE.replace(/\s+/g, "")}`}
                data-cursor="disable"
                onClick={(e) => {
                  e.preventDefault();
                  copyText(PHONE, "phone");
                }}
              >
                {PHONE}
              </a>
              {copiedField === "phone" && (
                <span className="contact-copied">Copied!</span>
              )}
            </p>
            <h4>Location</h4>
            <p>Bengaluru, Karnataka, India</p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/vaidusdp"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://linkedin.com/in/vaidus-sst"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
            <a
              href="https://leetcode.com/u/vaizus"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LeetCode <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Vaidus</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
