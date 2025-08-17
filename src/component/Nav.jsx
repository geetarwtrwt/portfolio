import React from "react";
import HomeIcon from "@mui/icons-material/Home";
import Person2Icon from "@mui/icons-material/Person2";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import EmailIcon from "@mui/icons-material/Email";
import Tooltip from "@mui/material/Tooltip";
import Zoom from "@mui/material/Zoom";
import { motion } from "framer-motion";
import { right } from "../assets/framer";
function Nav() {
  let navList = [
    { id: 0, name: "Home", icon: HomeIcon, to: "#home" },
    { id: 1, name: "About", icon: Person2Icon, to: "#about" },
    { id: 2, name: "Portfolio", icon: BusinessCenterIcon, to: "#portfolio" },
    { id: 3, name: "Contact", icon: EmailIcon, to: "#contact" },
  ];
  return (
    <>
      <header className="h-1/2 fixed top-1/2 right-0 -translate-y-1/2 text-white bg-darkGray px-2 rounded-xl max-xs:px-1.5 z-50">
        <motion.nav
          initial="offscreen"
          animate="onscreen"
          variants={right}
          className="h-full"
        >
          <ul className="w-full h-full flex flex-col justify-around">
            {navList.map((e) => {
              return (
                <li key={e.id} className="p-2 max-xs:p-1">
                  <Tooltip
                    title={e.name}
                    placement="left-start"
                    slots={{
                      transition: Zoom,
                    }}
                  >
                    <a href={e.to}>
                      <e.icon className="!text-3xl max-xs:!text-[25px]" />
                    </a>
                  </Tooltip>
                </li>
              );
            })}
          </ul>
        </motion.nav>
      </header>
    </>
  );
}

export default Nav;
