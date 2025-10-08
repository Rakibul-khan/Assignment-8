import React from "react";
import DownloadIcon from "../assets/downloadsIcon.png";
import StarIcon from "../assets/starIcon.png";
import { NavLink } from "react-router";

const AppsCard = ({ app }) => {
  const { title, downloads, ratingAvg, image } = app;
  // console.log(image);
  return (
    <NavLink
      to={`/appdetails/${app.id}`}
      className="card bg-base-100  shadow-sm"
    >
      <figure className="p-3 ">
        <img src={image} alt="" className="rounded-xl " />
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
    </NavLink>
  );
};

export default AppsCard;
