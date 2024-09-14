import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function MobileMenu() {
  const [menuExpanded, setMenuExpanded] = useState(false);

  function toggleMenu() {
    setMenuExpanded((val) => !val);
  }

  return (
    <AnimatePresence>
      <button
        onClick={toggleMenu}
        className="p-4 border-gray3 rounded-lg border w-fit h-fit hover:bg-gray3 active:bg-gray-50 lg:hidden flex"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clipPath="url(#clip0_169_497)">
            <path
              d="M20 18C20.2549 18.0003 20.5 18.0979 20.6854 18.2728C20.8707 18.4478 20.9822 18.687 20.9972 18.9414C21.0121 19.1958 20.9293 19.4464 20.7657 19.6418C20.6021 19.8373 20.3701 19.9629 20.117 19.993L20 20H4C3.74512 19.9997 3.49997 19.9021 3.31463 19.7272C3.1293 19.5522 3.01777 19.313 3.00283 19.0586C2.98789 18.8042 3.07067 18.5536 3.23426 18.3582C3.39786 18.1627 3.6299 18.0371 3.883 18.007L4 18H20ZM20 11C20.2652 11 20.5196 11.1054 20.7071 11.2929C20.8946 11.4804 21 11.7348 21 12C21 12.2652 20.8946 12.5196 20.7071 12.7071C20.5196 12.8946 20.2652 13 20 13H4C3.73478 13 3.48043 12.8946 3.29289 12.7071C3.10536 12.5196 3 12.2652 3 12C3 11.7348 3.10536 11.4804 3.29289 11.2929C3.48043 11.1054 3.73478 11 4 11H20ZM20 4C20.2652 4 20.5196 4.10536 20.7071 4.29289C20.8946 4.48043 21 4.73478 21 5C21 5.26522 20.8946 5.51957 20.7071 5.70711C20.5196 5.89464 20.2652 6 20 6H4C3.73478 6 3.48043 5.89464 3.29289 5.70711C3.10536 5.51957 3 5.26522 3 5C3 4.73478 3.10536 4.48043 3.29289 4.29289C3.48043 4.10536 3.73478 4 4 4H20Z"
              fill="black"
            />
          </g>
          <defs>
            <clipPath id="clip0_169_497">
              <rect width="24" height="24" fill="white" />
            </clipPath>
          </defs>
        </svg>
      </button>
      <motion.div
        id="myMenu"
        className="fixed right-0 top-0 bg-blue2 z-50 flex flex-col"
        initial={{ width: 0, height: 0 }}
        animate={
          menuExpanded
            ? {
                width: ["5vw", "100vw"],
                height: ["5vh", "100vh"],
                borderBottomLeftRadius: ["50%", 0],
              }
            : {}
        }
      >
        <div className="flex  justify-between pt-6">
          <div>
            <img src="/assets/icons/logo2.png" className="pl-5" />
          </div>
          <div className="flex pr-5">
            <motion.button
              layoutId="header_menu_togglebtn"
              initial={{ opacity: 0 }}
              animate={{ opacity: menuExpanded ? 1 : 0 }}
              className="closebtn self-center border rounded-md h-fit bg-gray7 text-black p-3 flex justify-center items-center"
              onClick={() => setMenuExpanded(!menuExpanded)}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="white"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2.53317 19.3334L0.666504 17.4667L8.13317 10.0001L0.666504 2.53341L2.53317 0.666748L9.99984 8.13341L17.4665 0.666748L19.3332 2.53341L11.8665 10.0001L19.3332 17.4667L17.4665 19.3334L9.99984 11.8667L2.53317 19.3334Z"
                  fill="white"
                />
              </svg>
            </motion.button>
          </div>
        </div>
        <div className="p-6 pt-6">
          <div className="border-b-2 border-gray4"></div>
        </div>
        <div className="container mx-auto overflow-y-auto flex flex-col flex-grow">
          <ul className="pt-8 font-Satoshi text-white font-bold text-lg leading-6.3 flex flex-col items-center gap-8 text-center">
            <li className="hover:bg-orange1 hover:text-white rounded-lg px-4 py-2 h-fit">
              <a href="/">Home</a>
            </li>
            <li className="hover:bg-orange1 hover:text-white rounded-lg px-4 py-2 h-fit">
              <a href="/pool">Swimming Pool</a>
            </li>
            <li className="hover:bg-orange1 hover:text-white rounded-lg px-4 py-2 h-fit">
              <a href="/rooms">Rooms</a>
            </li>
            <li className="hover:bg-orange1 hover:text-white rounded-lg px-4 py-2 h-fit">
              <a href="/ihre_ansprechpartner">Ihre Ansprechpartner</a>
            </li>
            <li className="hover:bg-orange1 hover:text-white rounded-lg px-4 py-2 h-fit">
              <a href="/wedding">Events</a>
            </li>
            <li className="hover:bg-orange1 hover:text-white rounded-lg px-4 py-2 h-fit">
              <a href="/contact">Contact us</a>
            </li>
          </ul>
          <div className="pt-48">
            <div className="text-white text-center font-medium text-1.7xl leading-5.2">
              Follow Us
            </div>
            <div className="justify-center flex gap-x-16 pt-10">
              <a href="#">
                {" "}
                <img src="/assets/icons/facebook_icon.svg" className="" />
              </a>
              <a href="#">
                {" "}
                <img src="/assets/icons/twitter_icon.svg" className="" />
              </a>
              <a href="#">
                <img src="/assets/icons/instagram_icon.svg" className="" />
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
