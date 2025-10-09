import React, { useEffect, useState } from "react";
import InstallAppCard from "./InstallAppCard";

const Installation = () => {
  const [installApp, setInstallApp] = useState([]);

  useEffect(() => {
    const savedApp = JSON.parse(localStorage.getItem("install"));
    if (savedApp) {
      setInstallApp(savedApp);
    }
  }, []);
  console.log(installApp);
  return (
    <div className="bg-[#f5f5f5]">
      <h1 className="font-semibold text-4xl text-center my-4">
        Your Installed Apps
      </h1>
      <div className="flex justify-between w-11/12 mx-auto my-4 items-center">
        <h1 className="font-semibold text-xl">0 Apps found</h1>
      </div>
      <div className="flex flex-col gap-3">
        {installApp.map((app) => (
          <InstallAppCard
            setInstallApp={setInstallApp}
            installApp={installApp}
            key={app.id}
            app={app}
          ></InstallAppCard>
        ))}
      </div>
    </div>
  );
};

export default Installation;
