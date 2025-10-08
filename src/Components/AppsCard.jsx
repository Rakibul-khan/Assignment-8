import React from "react";
import DownloadIcon from "../assets/downloadsIcon.png";
import StarIcon from "../assets/starIcon.png";

const AppsCard = ({ app }) => {
  const { title, downloads, ratingAvg } = app;
  return (
    <div className="card bg-base-100  shadow-sm">
      <figure className="p-3 ">
        <img
          src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
          alt="Shoes"
          className="rounded-xl"
        />
      </figure>
      <div className="card-body items-center text-center">
        <h2 className="card-title">{title}</h2>
        <div className="flex gap-10">
          <h1 className="flex gap-1">
            <img src={DownloadIcon} alt="" />
            {downloads}
          </h1>
          <h1 className="flex gap-1">
            <img src={StarIcon} alt="" />
            {ratingAvg}
          </h1>
        </div>
      </div>
    </div>
  );
};

export default AppsCard;
