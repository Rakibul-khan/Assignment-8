import React, { useState } from "react";
import { useParams } from "react-router";
import useApps from "../Hooks/useApps";
import SampleImg from "../assets/image5.png";
import DownloadIcons from "../assets/downloadsIcon.png";
import IconReview from "../assets/icon-review.png";
import StarIcon from "../assets/starIcon.png";

const AppDetails = () => {
  const [toggle, setToggle] = useState(false);
  const { id } = useParams();
  const { apps, loading } = useApps();

  if (loading) return <h1>Loading...</h1>;
  const findApp = apps.find((app) => app.id == id);
  //   console.log(findApp);
  const handleClick = () => {
    if (toggle === false) {
      setToggle(true);
    }

    localStorage.setItem("install", JSON.stringify(findApp));
  };

  return (
    <div className="bg-[#f8f8f8] ]">
      <div className="flex gap-6 mt-10">
        <div className="p-4">
          <img
            className="w-[300px] rounded-lg p-3"
            src={findApp.image}
            alt=""
          />
        </div>
        <div className="flex-1 p-4 space-y-3">
          <h1 className="font-semibold text-4xl">{findApp.title}</h1>
          <h1 className="border-b-2 border-gray-300 pb-3">
            Develop by{" "}
            <span className="text-blue-600 font-medium">
              {findApp.companyName}
            </span>
          </h1>
          <div className="flex items-center gap-15 mt-6">
            <div>
              <img className="w-10 object-cover" src={DownloadIcons} alt="" />
              <h1>Downloads</h1>
              <p className="font-bold text-3xl">{findApp.downloads}</p>
            </div>
            <div>
              <img className="w-10" src={StarIcon} alt="" />
              <h1>Average Ratings</h1>
              <p className="font-bold text-[32px]">{findApp.ratingAvg}</p>
            </div>
            <div>
              <img className="w-10" src={IconReview} alt="" />
              <h1>Total Reviews</h1>
              <p className="font-bold text-3xl">{findApp.reviews}</p>
            </div>
          </div>
          <div className="mt-8">
            <button
              disabled={toggle == true}
              onClick={handleClick}
              className="btn btn-outline text-xl p-5 bg-[#00d390] text-white"
            >
              {`${toggle ? "Installed" : "Install Now"}  (${findApp.size}MB)`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppDetails;
