import React from "react";
import { Outlet } from "react-router";
import Home from "./Home";
import Footer from "./Footer";
import Navbar from "./Navbar";
import Banner from "./Banner";

const MainLayout = () => {
  return (
    <div className=" flex flex-col h-[100vh] ">
      <Navbar></Navbar>
      {/* <Banner></Banner> */}
      <Outlet className="flex-1  "></Outlet>
      <Footer></Footer>
    </div>
  );
};

export default MainLayout;
