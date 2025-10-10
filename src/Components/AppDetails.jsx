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
    const existingApp = JSON.parse(localStorage.getItem("install"));
    let updatedApp = [];
    if (existingApp) {
      const isDuplicate = existingApp.some((a) => a.id === findApp.id);
      if (isDuplicate) {
        return alert("You have already the app in you cart");
      }
      updatedApp = [...existingApp, findApp];
    } else {
      updatedApp.push(findApp);
    }

    localStorage.setItem("install", JSON.stringify(updatedApp));
    return alert("You have successfully install the app");
  };

  return (
    <div className="bg-[#f8f8f8] ]">
      <div className="flex flex-col md:flex-row md:gap-6 md:mt-10">
        <div className="p-4">
          <img
            className="w-[300px] mx-auto md:mx-0 rounded-lg p-3"
            src={findApp.image}
            alt=""
          />
        </div>
        <div className="md:flex-1 p-4 space-y-3">
          <h1 className="font-semibold text-4xl">{findApp.title}</h1>
          <h1 className="border-b-2 border-gray-300 pb-3">
            Develop by{" "}
            <span className="text-blue-600 font-medium">
              {findApp.companyName}
            </span>
          </h1>
          <div className="flex items-center gap-5 md:gap-15 mt-6">
            <div>
              <img className="w-10 object-cover" src={DownloadIcons} alt="" />
              <h1>Downloads</h1>
              <p className="font-bold text-3xl">{findApp.downloads}B+</p>
            </div>
            <div>
              <img className="w-10" src={StarIcon} alt="" />
              <h1>Average Ratings</h1>
              <p className="font-bold text-3xl">{findApp.ratingAvg}</p>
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
