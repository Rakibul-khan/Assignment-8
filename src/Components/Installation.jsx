import React, { useEffect, useState } from "react";
import InstallAppCard from "./InstallAppCard";

const Installation = () => {
  const [installApp, setInstallApp] = useState([]);
  const [sort, setSort] = useState("none");

  const handleSort = () => {
    let sortedData = [...installApp];
    if (sort === "lowtohigh") {
      sortedData.sort((a, b) => a.size - b.size);
    } else if (sort === "hightolow") {
      sortedData.sort((a, b) => b.size - a.size);
    }

    setInstallApp(sortedData);
  };

  useEffect(() => {
    const savedApp = JSON.parse(localStorage.getItem("install"));
    if (savedApp) {
      setInstallApp(savedApp);
    }
  }, []);

  // console.log(installApp);
  return (
    <div className="bg-[#f5f5f5]">
      <h1 className="font-semibold text-4xl text-center my-4">
        Your Installed Apps
      </h1>
      <div className="flex flex-col md:flex-row justify-between w-11/12 mx-auto my-4 items-center">
        <h1 className="font-semibold text-xl mb-2">
          {installApp.length} Apps found
        </h1>
        <h1 className="font-semibold text-xl">
          {" "}
          {installApp.length == 0 ? "You don't have any installed app" : ""}
        </h1>

        <label className="px-3 py-2 border-2 rounded-lg">
          <select
            className="outline-none"
            value={sort}
            onClick={handleSort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="none">Sort By downloads</option>
            <option value="lowtohigh">Low - High</option>
            <option value="hightolow">High - Low</option>
          </select>
        </label>
      </div>
      <div className="flex flex-col gap-3">
        {installApp.map((app) => (
          <InstallAppCard
            setInstallApp={setInstallApp}
            key={app.id}
            app={app}
          ></InstallAppCard>
        ))}
      </div>
    </div>
  );
};

export default Installation;
