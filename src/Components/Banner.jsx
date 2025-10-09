import React from "react";
import PlayStoreIcon from "../assets/playStoreIcon.png";
import AppStoreIcon from "../assets/appStoreIcon.png";
import heroImg from "../assets/hero.png";

const Banner = () => {
  return (
    <div className="bg-[#f8f8f8]">
      <div className="flex items-center justify-center pt-10 ">
        <div className="text-center space-y-2  ">
          <h1 className="font-bold text-5xl">We Build</h1>
          <h1>
            <span className="font-bold text-5xl text-[#8c5aeb]">
              Productive
            </span>{" "}
            <span className="font-bold text-5xl">Apps</span>
          </h1>
          <p className="text-gray-600 text-[18px] p-3 md:w-[900px] my-6 ">
            At HERO.IO, we craft innovative apps designed to make everyday life
            simpler, smarter, and more exciting.Our goal is to turn your ideas
            into digital experiences that truly make an impact
          </p>
          <div className="mb-2">
            {" "}
            <button className="btn btn-outline mr-3 p-3 ">
              <a
                className="flex items-center"
                href="https://play.google.com/store/games?hl=en"
              >
                <img className="w-[28px]" src={PlayStoreIcon} alt="" />
                <span>Google Play</span>
              </a>
            </button>
            <button className="btn btn-outline mr-3 p-3 ">
              <a
                className="flex items-center gap-2"
                href="https://www.apple.com/in/app-store/"
              >
                <img className="w-[28px]" src={AppStoreIcon} alt="" />
                <span>App Store</span>
              </a>
            </button>
          </div>
        </div>
      </div>
      <section>
        <div className="flex justify-center items-center mt-5">
          <img src={heroImg} alt="" />
        </div>
        <div className="flex flex-col items-center justify-center bg-[#642fe4] p-10 text-white space-y-4 w-full">
          <h1
            className="text-center md:text-left
            text-5xl font-semibold"
          >
            Trusted by Millions, Built for You
          </h1>
          <div className="flex-col space-y-3 md:flex md:flex-row md:gap-23 py-5">
            <div>
              <h1 className="text-[14px]">Total Downloads</h1>
              <h1 className="font-bold text-5xl my-2">29.6M</h1>
              <p className="text-[14px]">21% more than last month</p>
            </div>
            <div>
              <h1 className="text-[14px]">Total Reviews</h1>
              <h1 className="font-bold text-5xl my-2">906K</h1>
              <p className="text-[14px]">46% more than last month</p>
            </div>
            <div>
              <h1 className="text-[14px]">Active Apps</h1>
              <h1 className="font-bold text-5xl my-2">132+</h1>
              <p className="text-[14px]">31 More Will launch</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Banner;
