import React, { useState } from "react";
import img1 from "../assets/portfolilo/1.webp";
import img2 from "../assets/portfolilo/2.webp";
import img3 from "../assets/portfolilo/3.webp";
import img4 from "../assets/portfolilo/4.webp";
import img5 from "../assets/portfolilo/5.png";
import img6 from "../assets/portfolilo/6.png";
import { motion } from "framer-motion";
import { parent, up } from "../assets/framer";

let workImg = [
  {
    id: 0,
    det: "html, css",
    imgUrl: img1,
    projectName: "CREATIVE WEB DESIGN",
    link: "https://creative-web-design-geeta.netlify.app/",
  },
  {
    id: 1,
    det: "html, bootstrap , javascript, gsap",
    imgUrl: img2,
    projectName: "Gourmet au Catering",
    link: "https://gourmet-au-catering-geeta.netlify.app/",
  },
  {
    id: 2,
    det: "html, css , javascript",
    imgUrl: img3,
    projectName: "Cara",
    link: "https://cara-geeta.netlify.app/",
  },
  {
    id: 3,
    det: "html, bootstrap , javascript, gsap",
    imgUrl: img4,
    projectName: "Foodies",
    link: "https://foodies-geeta.netlify.app/",
  },
  {
    id: 4,
    det: "react, nextjs , tailwind css, mongodb",
    imgUrl: img5,
    projectName: "Dil Se Likha",
    link: "https://dil-se-likha.vercel.app",
  },
  {
    id: 5,
    det: "react, nextjs, tailwind css, mongodb",
    imgUrl: img6,
    projectName: "Paisa Kidhar Gaya?",
    link: "https://paisa-kidhar-gaya.vercel.app",
  },
];
function Portfolio() {
  return (
    <>
      <section className="text-white">
        <h2 className="heading1">
          My <span className="text-mainColor">Portfolio</span>
          <span className="titleBg">works</span>
        </h2>

        <motion.div
          variants={parent}
          initial="offscreen"
          whileInView="onscreen"
          className="my-20 flex gap-8 flex-wrap justify-between max-md:gap-6"
        >
          {workImg.map((e) => {
            return (
              <motion.div
                variants={up}
                key={e.id}
                className="overflow-hidden w-[45%] h-[280px] bg-darkGray rounded-xl text-center  group max-sm:w-[100%] max-sm:h-[220px]"
              >
                <a
                  className="h-full flex flex-col gap-2 pb-4 max-md:pb-2"
                  href={e.link}
                  target="_blank"
                >
                  <div className="h-3/4 w-full overflow-hidden">
                    <img
                      className="w-full h-full group-hover:scale-[1.1] duration-500"
                      src={e.imgUrl}
                    />
                  </div>
                  <div className="px-1">
                    <p className="text-2xl font-bold group-hover:text-mainColor duration-500 max-md:text-lg">
                      {e.projectName}
                    </p>
                    <p className="capitalize font-medium text-white6 ">
                      {e.det}
                    </p>
                  </div>
                </a>
              </motion.div>
            );
          })}
        </motion.div>
      </section>
    </>
  );
}

export default Portfolio;
