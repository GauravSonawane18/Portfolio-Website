"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef } from "react";
import { Input } from "@/components/ui/input";
import emailjs from "@emailjs/browser";
import { Textarea } from "@/components/ui/textarea";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaExclamationCircle,
} from "react-icons/fa";
import Footer from "@/components/Footer";

const info = [
  {
    icon: <FaPhoneAlt />,
    title: "Phone",
    description: "(+91) 7447728645",
    href: "tel:+917447728645",
  },
  {
    icon: <FaEnvelope />,
    title: "Email",
    description: "gaurav.sonawane.08080@gmail.com",
    href: "mailto:gaurav.sonawane.08080@gmail.com",
  },
  {
    icon: <FaMapMarkerAlt />,
    title: "Address",
    description: "Pune, Maharashtra, India, 411045",
  },
];

export default function ContactSection() {
  // idle | loading | success | error
  const [status, setStatus] = useState("idle");

  const formRef = useRef(null);
  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("loading");

    emailjs
      .sendForm(
        "service_portfolio",
        "template_auto-reply",
        formRef.current,
        "Y2ff7EtEqXxGDB_Zf"
      )
      .then(
        () => {
          setStatus("success");
          formRef.current.reset();

          setTimeout(() => setStatus("idle"), 4000);
        },
        (error) => {
          console.error(error);
          setStatus("error");
        }
      );
  };

  const isLocked = status === "loading" || status === "success";

  return (
    <section id="contact" className="pt-6 sm:pt-14 pb-0 flex flex-col">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ delay: 0.15, duration: 0.4, ease: "easeIn" }}
        className="w-full flex-1 py-3 sm:py-8"
      >
        <div className="container mx-auto">
          <div className="flex flex-col xl:flex-row gap-5 sm:gap-8 xl:gap-12 items-stretch xl:items-center">
            {/* INFO BLOCK */}
            <div className="w-full xl:w-[42%] flex flex-col justify-center">
              <div className="mb-3 sm:mb-5 text-center xl:text-left">
                <span className="hidden xl:block text-accent text-[11px] sm:text-xs uppercase tracking-[0.22em] font-medium mb-1">
                  Get In Touch
                </span>
                <h3 className="text-3xl sm:text-4xl font-bold text-white">
                  Contact <span className="text-accent">Me</span>
                </h3>
              </div>

              {/* Mobile: single merged tile with one-line icon + detail rows */}
              <div className="md:hidden soft3d-surface rounded-2xl p-2.5 flex flex-col gap-1 w-full">
                {info.map((item, index) => {
                  const rowContent = (
                    <>
                      <div className="soft3d-tile w-6 h-6 text-accent rounded-md flex items-center justify-center shrink-0">
                        <span className="text-[11px]">{item.icon}</span>
                      </div>
                      <span className="text-[11px] sm:text-xs font-medium text-white truncate">
                        {item.description}
                      </span>
                    </>
                  );

                  return item.href ? (
                    <a
                      key={index}
                      href={item.href}
                      className="flex items-center gap-2 min-w-0 hover:text-accent transition-colors"
                    >
                      {rowContent}
                    </a>
                  ) : (
                    <div key={index} className="flex items-center gap-2 min-w-0">
                      {rowContent}
                    </div>
                  );
                })}
              </div>

              {/* Tablet/Desktop: separate 3D tiles */}
              <ul className="hidden md:flex flex-col gap-3.5 w-full">
                {info.map((item, index) => {
                  const tileClassName =
                    "soft3d-surface rounded-2xl p-4 flex items-center gap-4";
                  const content = (
                    <>
                      <div className="soft3d-tile min-w-[46px] h-[46px] text-accent rounded-xl flex items-center justify-center shrink-0">
                        <div className="text-[18px]">{item.icon}</div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white/55 text-[11px] uppercase tracking-wider leading-tight">
                          {item.title}
                        </p>
                        <p className="text-sm md:text-base font-medium text-white leading-snug break-words">
                          {item.description}
                        </p>
                      </div>
                    </>
                  );

                  return (
                    <li key={index}>
                      {item.href ? (
                        <a
                          href={item.href}
                          className={`${tileClassName} transition-transform duration-200 hover:-translate-y-0.5`}
                        >
                          {content}
                        </a>
                      ) : (
                        <div className={tileClassName}>{content}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* FORM BLOCK */}
            <div className="w-full xl:w-[58%]">
              <span className="xl:hidden text-accent text-[11px] sm:text-xs uppercase tracking-[0.22em] font-medium block text-center mb-2.5">
                Get In Touch
              </span>
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="soft3d-surface flex flex-col gap-3 sm:gap-4 p-4 sm:p-8 rounded-2xl sm:rounded-3xl"
              >
                <div className="space-y-1.5 text-center sm:text-left">
                  <h3 className="text-2xl sm:text-3xl font-bold text-accent drop-shadow-[0_4px_12px_rgba(0,255,153,0.18)]">
                    Let&apos;s work together
                  </h3>
                  <p className="text-white/65 text-xs sm:text-base leading-relaxed">
                    Feel free to reach out for collaborations, freelance
                    opportunities, internships, or full-time roles. Whether it’s
                    a project, idea, or just a question—I’d love to connect and
                    hear from you.
                  </p>
                </div>

                {/* inputs */}
                <div className="grid grid-cols-2 gap-2.5 md:gap-3">
                  <Input
                    type="text"
                    placeholder="First name"
                    name="client_name"
                    disabled={isLocked}
                    required
                  />
                  <Input
                    type="text"
                    placeholder="Last name"
                    disabled={isLocked}
                  />
                  <Input
                    type="email"
                    placeholder="Email address"
                    name="client_email"
                    className="col-span-2 sm:col-span-1"
                    disabled={isLocked}
                    required
                  />
                  <Input
                    type="tel"
                    placeholder="Phone number"
                    className="col-span-2 sm:col-span-1"
                    disabled={isLocked}
                  />
                </div>

                {/* textarea */}
                <Textarea
                  className="min-h-[76px] md:min-h-[120px] resize-none"
                  placeholder="Type your message here."
                  name="message"
                  disabled={isLocked}
                  required
                />

                {/* send button */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.96 }}
                    animate={
                      status === "error" ? { x: [0, -6, 6, -6, 6, 0] } : {}
                    }
                    transition={{ duration: 0.4 }}
                    className={`w-fit self-start md:min-w-[180px] px-4 py-2 md:px-6 md:py-3 rounded-full text-xs md:text-base font-semibold transition-all 
                      ${status === "idle" && "soft3d-pill-accent"} 
                      ${
                        status === "loading" &&
                        "soft3d-pill-accent opacity-80 cursor-wait"
                      } 
                      ${
                        status === "success" &&
                        "bg-green-500 text-white shadow-[0_10px_24px_rgba(34,197,94,0.35),inset_0_1px_2px_rgba(255,255,255,0.4)]"
                      } 
                      ${
                        status === "error" &&
                        "bg-red-500 text-white shadow-[0_10px_24px_rgba(239,68,68,0.35),inset_0_1px_2px_rgba(255,255,255,0.4)]"
                      }
                    `}
                    disabled={isLocked}
                  >
                    {status === "idle" && "Send Message"}
                    {status === "loading" && "Sending..."}
                    {status === "success" && "Sent ✓"}
                    {status === "error" && "Try Again"}
                  </motion.button>

                  <AnimatePresence>
                    {status === "success" && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center justify-center sm:justify-start gap-2 text-green-400 text-xs sm:text-sm"
                      >
                        <FaCheckCircle className="shrink-0" />
                        <span>
                          Message sent successfully. I’ll get back to you soon!
                        </span>
                      </motion.div>
                    )}

                    {status === "error" && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center justify-center sm:justify-start gap-2 text-red-400 text-xs sm:text-sm"
                      >
                        <FaExclamationCircle className="shrink-0" />
                        <span>Something went wrong. Please try again.</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </form>
            </div>
          </div>
        </div>
      </motion.div>
      <Footer />
    </section>
  );
}
