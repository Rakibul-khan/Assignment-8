import React from "react";
import PlayStoreIcon from "../assets/playStoreIcon.png";
import AppStoreIcon from "../assets/appStoreIcon.png";
import heroImg from "../assets/hero.png";

const Banner = () => {
  return (
    <div>
      <div className="flex items-center justify-center mt-10 ">
        <div className="text-center space-y-2  ">
          <h1 className="font-bold text-5xl">We Build</h1>
          <h1>
            <span className="font-bold text-5xl text-[#8c5aeb]">
              Productive
            </span>{" "}
            <span className="font-bold text-5xl">Apps</span>
          </h1>
          <p className="text-gray-600 text-[18px] md:w-[900px] my-4 ">
            At HERO.IO, we craft innovative apps designed to make everyday life
            simpler, smarter, and more exciting.Our goal is to turn your ideas
            into digital experiences that truly make an impact
          </p>
          <div>
            {" "}
            <button className="btn btn-outline mr-3 p-3">
              <img className="w-[28px]" src={PlayStoreIcon} alt="" />
              <span>Google Play</span>
            </button>
            <button className="btn btn-outline">
              <img className="w-[28px]" src={AppStoreIcon} alt="" />
              <span>App Store</span>
            </button>
          </div>
        </div>
      </div>
      <section>
        <div className="flex justify-center items-center mt-5">
          <img src={heroImg} alt="" />
        </div>
        <div className="flex flex-col items-center justify-center bg-[#642fe4] p-10 text-white space-y-4">
          <h1 className="text-5xl font-semibold">
            Trusted by Millions, Built for You
          </h1>
          <div className="flex gap-23">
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
