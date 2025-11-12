import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { IoMdMenu, IoMdClose } from "react-icons/io";
import { GiCharacter } from "react-icons/gi";
import { BsMagic } from "react-icons/bs";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 text-[#ac9c8b] hover:text-[#f6dbc6] transition"
      >
        {isOpen ? <IoMdClose size={26} /> : <IoMdMenu size={26} />}
      </button>
      <aside
        className={`fixed left-0 top-0 h-full w-80 bg-gradient-to-b from-[#fff3e6] to-[#fff9f3] text-[#f5e6d3] shadow-2xl flex flex-col items-center py-10 border-r border-[#fff3e6] transition-transform duration-500 ease-in-out z-40
        ${isOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        <h2 className="text-2xl font-bold mx-8 my-12 tracking-wide text-[#ac9c8b] transition duration-300">
          Harry Potter Explorer
        </h2>

        <nav className="w-full">
          <ul className="flex flex-col gap-6 px-8">
            <li>
              <NavLink
                to="/characters"
                className={({ isActive }) => `block text-2xl font-medium hover:text-[#ac9c8b] ${isActive && location.pathname === '/characters' ? "text-[#ac9c8b]" : "text-[#f6dbc6]"}`}
                onClick={() => setIsOpen(false)}
              >
                <span className="flex items-center gap-2">
                  <GiCharacter /> Characters
                </span>
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/spells"
                className={({ isActive }) => `block text-2xl font-medium hover:text-[#ac9c8b] ${isActive ? "text-[#ac9c8b]" : "text-[#f6dbc6]"}`}
                onClick={() => setIsOpen(false)}
              >
                <span className="flex items-center gap-2">
                  <BsMagic /> Spells
                </span>
              </NavLink>
            </li>
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
