import React from "react";
import { Link, NavLink } from "react-router";
import logoImg from "../assets/logo.png";
import githubImg from "../assets/githubIcon.png";

const Navbar = () => {
  return (
    <div>
      {" "}
      <div className="navbar bg-base-100 shadow-sm">
        <div className="w-11/12 mx-auto flex">
          <div className="navbar-start">
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {" "}
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />{" "}
                </svg>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
              >
                <li>
                  <NavLink to="/">Home</NavLink>
                </li>
                <li>
                  <NavLink to="/apps">Apps</NavLink>
                </li>
                <li>
                  <NavLink to="/installation">Installation</NavLink>
                </li>
              </ul>
            </div>
            <Link to="/" className="flex items-center text-xl">
              <img className="h-10" src={logoImg} alt="" />
              <span className="font-semibold text-2xl text-[#8150e8]">
                HERO.IO
              </span>
            </Link>
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">
              <li className="font-medium text-lg">
                <NavLink to="/">Home</NavLink>
              </li>
              <li className="font-medium text-lg">
                <NavLink to="/apps">Apps</NavLink>
              </li>
              <li className="font-medium text-lg">
                <NavLink to="/installation">Installation</NavLink>
              </li>
            </ul>
          </div>
          <div className="navbar-end">
            <a className="btn bg-[#8150e8] text-white ">
              <img src={githubImg} alt="" />
              <span>Contribute</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
