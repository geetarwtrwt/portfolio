import React, { useState, useEffect } from "react";
import Button from "@mui/material/Button";
import { ToastContainer, toast } from "react-toastify";
import DraftsIcon from "@mui/icons-material/Drafts";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import { IoIosSend } from "react-icons/io";
import "react-toastify/dist/ReactToastify.css";
import { motion } from "framer-motion";
import { opacityLeft, right } from "../assets/framer";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const data = {
      ...formData,
      access_key: "ccd20fe8-f242-4aae-b9b9-8ea1cc404d1b",
    };

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(data),
    }).then((res) => res.json());

    if (res.success) {
      toast.success("Message sent successfully!", { autoClose: 2000 });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } else {
      toast.error("Something went wrong, please try again.");
    }
  };

  return (
    <>
      <section>
        <h2 className="heading1">
          Get in <span className="text-mainColor">touch</span>
          <span className="titleBg">Contact</span>
        </h2>

        <div className="mt-20 overflow-x-hidden max-sm:mt-12">
          <motion.div
            initial="offscreen"
            whileInView="onscreen"
            variants={opacityLeft}
            className="space-y-6 max-mobile:space-y-2"
          >
            <h2 className="uppercase font-bold heading2 pb-0 text-left">
              dont be shy !
            </h2>
            <p>
              Feel free to get in touch with me. I always open to discussing new
              projects, creative ideas or opportunities to be part of your
              visions.
            </p>
            <div className="flex gap-4 items-center">
              <DraftsIcon className="!text-4xl text-mainColor" />
              <div className="flex flex-col">
                <h4 className="text-white6 font-extrabold text-xl uppercase">
                  Mail me
                </h4>
                <a className="font-semibold" href="mailto:rwtgeet@gmail.com">
                  rwtgeet@gmail.com
                </a>
              </div>
            </div>

            <div className="flex gap-4 items-center mt-4">
              <LocalPhoneIcon className="!text-4xl text-mainColor" />
              <div className="flex flex-col">
                <h4 className="text-white6 font-extrabold text-xl uppercase">
                  call me
                </h4>
                <a className="font-semibold" href="tel:+919971790421">
                  +919971790421
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial="offscreen"
            whileInView="onscreen"
            variants={right}
            className="contactForm mt-10"
          >
            <form onSubmit={onSubmit} className="w-full">
              <div className="flex justify-between gap-4 max-sm:flex-col">
                <div>
                  <input
                    placeholder="your name"
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={onChange}
                    required
                  />
                </div>
                <div>
                  <input
                    placeholder="your email"
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={onChange}
                    required
                  />
                </div>
                <div>
                  <input
                    placeholder="your subject"
                    id="subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={onChange}
                    required
                  />
                </div>
              </div>

              <div className="my-8 max-lg:mt-6">
                <div>
                  <textarea
                    placeholder="your message"
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={onChange}
                    required
                  ></textarea>
                </div>
              </div>

              <Button
                className="!text-white !bg-mainColor !rounded-xl !py-2.5 !px-6 !tracking-wider !font-semibold !capitalize hover:!bg-hoverColor !duration-500"
                type="submit"
              >
                send message
                <span className="text-2xl ml-1">
                  <IoIosSend />
                </span>
              </Button>
            </form>
          </motion.div>
        </div>
        <ToastContainer />
      </section>
    </>
  );
}

export default Contact;
