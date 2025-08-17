import React from "react";
import cv from "../assets/geeta rawat CV.pdf";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import { motion } from "framer-motion";
import { parent, up } from "../assets/framer";
import Button from "@mui/material/Button";

function Home() {
  return (
    <section className=" max-md:h-full">
      <motion.div
        className="text-white space-y-12 max-lg:space-y-8"
        variants={parent}
        initial="offscreen"
        whileInView="onscreen"
      >
        <motion.h1
          initial="offscreen"
          whileInView="onscreen"
          variants={up}
          className="heading1"
        >
          Transforming Your Ideas into
          <span className="text-mainColor ml-4">Reality</span>
        </motion.h1>

        <motion.p
          variants={up}
          initial="offscreen"
          whileInView="onscreen"
          className="text-xl leading-8 max-xs:text-lg max-mobile:text-base"
        >
          Hi, I'm a passionate
          <span className="text-mainColor px-2">Full-Stack Developer</span>
          skilled in building modern, scalable, and responsive web applications.
          I specialize in creating seamless user experiences using
          <strong className="px-2">
            HTML, CSS, JavaScript, React, Next.js, and TailwindCSS
          </strong>
          . I also integrate libraries like
          <strong>SwiperJS, Framer Motion, and GSAP</strong> to bring engaging
          animations and interactivity. My focus is on developing
          <span className="text-mainColor px-2">
            pixel-perfect, high-performing, and responsive websites
          </span>
          that deliver smooth functionality across all devices.
          {/* Hi, I'm a passionate Front-End Developer skilled in creating visually
          stunning and responsive websites. I specialize in crafting seamless
          user experiences using HTML, CSS, JavaScript, and frameworks like
          React, TailwindCSS, Bootstrap, and SwiperJS. With tools like Framer
          Motion and GSAP, I add dynamic animations, bringing designs to life.
          My focus is on building pixel-perfect, responsive interfaces that not
          only look great but also perform flawlessly across all devices. */}
        </motion.p>

        <motion.div
          initial="offscreen"
          whileInView="onscreen"
          variants={up}
          className="flex gap-6 max-xs:flex-col max-xs:text-center"
        >
          <a
            href="#about"
            className="bg-mainColor rounded-xl py-1 px-4 hover:bg-hoverColor duration-500 max-mobile:py-0"
          >
            <Button className="!tracking-wider !font-semibold !capitalize !text-white">
              More about me
              <span className="icon">
                <ChevronRightIcon />
              </span>
            </Button>
          </a>
          <a
            href={cv}
            target="_blank"
            download
            className="border-2 border-mainColor rounded-xl py-1 px-4 hover:bg-hoverColor duration-500 max-mobile:py-0"
          >
            <Button className="!tracking-wider !font-semibold !capitalize !text-white">
              Download CV
              <span className="icon">
                <FileDownloadIcon />
              </span>
            </Button>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Home;
