import React from "react";
import myImg from "../assets/me/3.webp";
import InstagramIcon from "@mui/icons-material/Instagram";
import { FaFacebookF } from "react-icons/fa6";
import Button from "@mui/material/Button";
import { motion } from "framer-motion";
import { opacityLeft } from "../assets/framer";

let SidePage = () => {
  return (
    <>
      <motion.div
        variants={opacityLeft}
        initial="offscreen"
        whileInView="onscreen"
        className="sticky top-10 flex flex-col items-center p-8 gap-2 rounded-2xl h-fit bg-darkGray"
      >
        <img
          src={myImg}
          className="w-[240px] h-full object-cover rounded-2xl"
        />
        <div className="flex flex-col items-center">
          <p className="font-bold text-4xl max-xs:text-[28px]">Geeta <span className="text-mainColor">Rawat</span></p>
          <p className="text-lg font-semibold max-xs:text-[15px]">
            Front-End Developer
          </p>
          <p className="text-lg font-semibold max-xs:text-[15px]">
            New Delhi,India
          </p>
          <ul className="flex justify-start gap-5 mt-2.5 mb-4">
            <li>
              <a
                href="https://www.facebook.com/profile.php?id=100052865314101"
                target="_blank"
              >
                <Button className="!bg-white6 !w-[35px] !h-[35px] !min-w-[35px] !p-0.5 !rounded-full !text-white !text-lg hover:!bg-mainColor duration-[0.8s]">
                  <FaFacebookF />
                </Button>
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/geeta__rawat99/?igsh=MXFkMzBhbzl3M3Ficg%3D%3D#"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="!bg-white6 !w-[35px] !h-[35px] !min-w-[35px] p-0.5 !rounded-full !text-white !text-lg hover:!bg-mainColor duration-[0.8s]">
                  <InstagramIcon />
                </Button>
              </a>
            </li>
          </ul>
          <a
            href="#contact"
            className="mt-3 bg-mainColor text-center w-2/3 rounded-xl !py-1 hover:!bg-hoverColor !duration-500 max-xs:!py-0"
          >
            <Button className="!tracking-wider !font-semibold !capitalize !text-white">
              Let's Talk
            </Button>
          </a>
        </div>
      </motion.div>
    </>
  );
};
export default SidePage;
