import React from "react";
import cv from "../assets/geeta rawat CV.pdf";
// import { Link } from "react-router-dom";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import SchoolIcon from "@mui/icons-material/School";
import Button from "@mui/material/Button";

import { motion } from "framer-motion";
import { parent, opacityLeft, right, up, opacity } from "../assets/framer";

import html from "../assets/skill/html.webp";
import css from "../assets/skill/css.webp";
import js from "../assets/skill/js.webp";
import react from "../assets/skill/react.webp";
import tailwind from "../assets/skill/tailwind.webp";
import nextjs from "../assets/skill/next-js2.png";
import framerMotion from "../assets/skill/framerMotion.webp";
import github from "../assets/skill/github.webp";
import gsap from "../assets/skill/gsap.webp";
import swiper from "../assets/skill/swiper.webp";
import node from "../assets/skill/node.png";
import express from "../assets/skill/express.png";
import mdb from "../assets/skill/mdb.png";

function About() {
  let skills = [
    { id: 0, url: html, label: "HTML" },
    { id: 1, url: css, label: "CSS" },
    { id: 2, url: js, label: "Javascript" },
    { id: 3, url: react, label: "React" },
    { id: 4, url: nextjs, label: "Next.js" },
    { id: 5, url: tailwind, label: "Tailwind" },
    { id: 6, url: framerMotion, label: "Framer Motion" },
    { id: 7, url: github, label: "Github" },
    { id: 8, url: gsap, label: "Gsap" },
    { id: 9, url: swiper, label: "Swiper" },
    { id: 10, url: node, label: "Node" },
    { id: 11, url: express, label: "Express" },
    { id: 12, url: mdb, label: "Mongo Db" },
  ];

  let exprerienceArr = [
    {
      id: 0,
      exp: "Fresher",
      det: "I am a fresher passionate about full-stack development and design. I have learned skills like HTML, CSS, JavaScript, React, Next.js, TailwindCSS, Node, Express, MongoDb, SwiperJS, Framer Motion, and GSAP. I am excited to bring my creativity and problem-solving skills to real projects while building modern, responsive, and dynamic web applications.",
    },
  ];

  let educationArr = [
    {
      id: 0,
      year: "2024-",
      yearSpan: 2025,
      edu: "Full Stack Developer",
      eduSpan: "Dice Academy",
      det: "Currently pursuing a Full Stack Development Course from Dice Academy",
    },
    {
      id: 1,
      year: 2023,
      edu: "Master's degree",
      eduSpan: "IGNOU",
      det: "Completed my Master’s in Hindi from IGNOU.",
    },
    {
      id: 2,
      year: 2019,
      edu: "graduation",
      eduSpan: "P.G.D.A.V(EVE.) (University of Delhi)",
      det: "Graduated with a Bachelor's degree in Hindi from P.G.D.A.V(EVE) (University of Delhi).",
    },
    {
      id: 3,
      year: 2016,
      edu: 12,
      sub: "th",
      eduSpan: "CBse",
      det: "Completed my higher secondary education in the Humanities stream, with a subjects like History, Political Science, English, Physical Education and Hindi.",
    },
    {
      id: 4,
      year: 2014,
      edu: 10,
      sub: "th",
      eduSpan: "CBse",
      det: "Completed my secondary education with a general focus on core subjects like Mathematics, Science, Hindi , English, Sanskrit and Social Studies.",
    },
  ];

  return (
    <section id="about" className="text-white max-md:h-full mt-24 mb-8">
      <motion.h2
        initial="offscreen"
        whileInView="onscreen"
        variants={up}
        className="heading1"
      >
        about <span className="text-mainColor">me</span>
        <span className="titleBg ">resume</span>
      </motion.h2>

      <motion.div
        initial="offscreen"
        whileInView="onscreen"
        variants={parent}
        className="pt-28 max-mobile:pt-12"
      >
        <motion.h2 variants={opacityLeft} className="heading2">
          personal info
        </motion.h2>

        <motion.div
          variants={up}
          className=" flex justify-evenly max-md:flex-col gap-6"
        >
          <div className="space-y-3 ">
            <h4 className="heading4 text-white6 text-lg font-medium">
              First Name: <span className="text-white">Geeta</span>
            </h4>
            <h4 className="text-white6 text-lg font-medium">
              Last Name: <span className="text-white">Rawat</span>
            </h4>
            <h4 className="text-white6 text-lg font-medium">
              Age: <span className="text-white">26 Years</span>
            </h4>
            <h4 className="text-white6 text-lg font-medium">
              Nationality: <span className="text-white">Indian</span>
            </h4>
            <h4 className="text-white6 text-lg font-medium">
              Freelance: <span className="text-white">Available</span>
            </h4>
          </div>

          <div className="space-y-3  ">
            <h4 className="text-white6 text-lg font-medium">
              Address: <span className="text-white">Delhi</span>
            </h4>
            <h4 className="text-white6 text-lg font-medium">
              Phone:
              <span className="text-white">
                <a href="tel:+919971790421">+919971790421</a>
              </span>
            </h4>
            <h4 className="text-white6 text-lg font-medium">
              Email:
              <span className="text-white">
                <a href="mailto:rwtgeet@gmail.com">rwtgeet@gmail.com</a>
              </span>
            </h4>
            <h4 className="text-white6 text-lg font-medium">
              Language: <span className="text-white">Hindi, English</span>
            </h4>
          </div>
        </motion.div>

        <motion.div variants={up} className="!mt-8 max-md:!mt-2 text-center">
          <a
            href={cv}
            target="_blank"
            download
            className=" bg-mainColor rounded-xl  py-3 px-4 max-xs:px-2.5 max-xs:text-sm hover:bg-hoverColor duration-500"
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

      <hr className="w-1/2 mx-auto border-t-[0.5px] my-14" />

      <div className="py-4">
        <motion.h2
          initial="offscreen"
          whileInView="onscreen"
          variants={opacityLeft}
          className="heading2"
        >
          My Skills
        </motion.h2>

        <motion.div
          initial="offscreen"
          whileInView="onscreen"
          variants={parent}
          className="flex flex-wrap justify-between gap-6 max-md:gap-4"
        >
          {skills.map((e) => {
            return (
              <motion.div
                variants={up}
                key={e.id}
                className="bg-darkGray rounded-lg flex gap-2 py-4 px-6 w-[200px] hover:bg-mainColor duration-500 max-xl:w-[175px] max-xl:px-4 max-xs:py-2 max-xs:w-full"
              >
                <img
                  src={e.url}
                  className="w-[50px] h-[50px] rounded-xl bg-white p-2 object-cover max-mobile:w-[40px] max-mobile:h-[40px]"
                />
                <h5 className="text-lg font-bold">{e.label}</h5>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <hr className="w-1/2 mx-auto border-t-[0.5px] my-10" />

      <div>
        <motion.h2
          variants={opacityLeft}
          initial="offscreen"
          whileInView="onscreen"
          className="heading2"
        >
          Experience & Education
        </motion.h2>

        <div className="overflow-x-hidden p-4 flex gap-20 experienceWork max-md:flex-col max-lg:gap-8">
          <motion.div
            initial="offscreen"
            whileInView="onscreen"
            variants={parent}
            className="w-1/2 max-md:w-full"
          >
            {educationArr.map((e) => {
              return (
                <motion.div
                  key={e.id}
                  variants={opacityLeft}
                  whileHover={{ scale: 1.05, transition: { duration: 0.8 } }}
                  className="box"
                >
                  <div>
                    <span className="icon">
                      <SchoolIcon />
                    </span>
                  </div>
                  <div>
                    <span>
                      {e.year} {e.yearSpan}
                    </span>
                    <h4 className="my-2">
                      {e.edu}- <span>{e.eduSpan}</span>
                    </h4>
                    <p>{e.det}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div
            initial="offscreen"
            whileInView="onscreen"
            variants={parent}
            className="w-1/2 max-md:w-full"
          >
            {exprerienceArr.map((e) => {
              return (
                <motion.div
                  key={e.id}
                  variants={right}
                  whileHover={{ scale: 1.05, transition: { duration: 0.8 } }}
                  className="box"
                >
                  <div>
                    <span className="icon">
                      <BusinessCenterIcon />
                    </span>
                  </div>
                  <div>
                    <h4 className="my-3">{e.exp}</h4>
                    <p>{e.det}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
