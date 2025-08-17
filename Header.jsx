import React, { useState } from "react";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <header className="w-full h-[13vh] bg-blue-950 flex justify-between items-center px-2 md:px-8">
        <h1 className="text-3xl text-white font-bold">ETEC CENTER.</h1>

        
        <ul className="lg:flex md:flex gap-8 hidden">
          <li>
            <a href="#" className="text-[18px] text-white hover:text-yellow-300">
              Home
            </a>
          </li>
          <li>
            <a href="#" className="text-[18px] text-white">
              About
            </a>
          </li>
          <li>
            <a href="#" className="text-[18px] text-white">
              Course
            </a>
          </li>
          <li>
            <a href="#" className="text-[18px] text-white">
              Contact Us
            </a>
          </li>
        </ul>

        
        <button onClick={() => setOpen(!open)} className="lg:hidden md:hidden">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="80px"
            height="40px"
            fill="currentColor"
            className="bi bi-list text-white"
            viewBox="0 0 16 16"
          >
            <path
              fillRule="evenodd"
              d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 
                 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 
                 0 0 1 .5-.5h10a.5.5 0 0 1 
                 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 
                 0 0 1 .5-.5h10a.5.5 0 0 1 
                 0 1H3a.5.5 0 0 1-.5-.5"
            />
          </svg>
        </button>
      </header>

      
      {open&&(
        <div className=" w-full h-auto bg-blue-800 px-2 py-4 md:hidden lg:hidden">
          <ul className="flex flex-col gap-5">
            <li>
              <a
                href="#"
                className="text-[20px] text-white hover:text-yellow-300"
              >
                Home
              </a>
            </li>
            <li>
              <a href="#" className="text-[20px] text-white">
                About
              </a>
            </li>
            <li>
              <a href="#" className="text-[20px] text-white">
                Course
              </a>
            </li>
            <li>
              <a href="#" className="text-[20px] text-white">
                Contact Us
              </a>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Header;
