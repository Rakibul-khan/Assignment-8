import React, { useState } from "react";
import useApps from "../Hooks/useApps";
import AppsCard from "./AppsCard";

const Apps = () => {
  const useApp = useApps();
  const [searchItem, setSearchItem] = useState("");
  const searchTerm = searchItem.trim().toLocaleLowerCase();

  const handleSearch = (e) => {
    console.log(e.target.value);
  };
  return (
    <div>
      <h1 className="font-semibold text-4xl text-center mt-5">
        Our All Applications
      </h1>
      <p className="text-gray-500 text-center my-2">
        Explore All Apps on the Market developed by us. We code for Millions
      </p>

      <div className="flex justify-between w-11/12 mx-auto items-center">
        <h1 className="font-semibold text-lg">()Apps Found</h1>
        <label
          defaultValue={searchItem}
          onChange={handleSearch}
          className="input"
        >
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input type="search" required placeholder="Search" />
        </label>
      </div>
      <div className="grid grid-cols-4 gap-3 w-11/12 mx-auto">
        {useApp.apps.map((app) => (
          <AppsCard key={app.id} app={app}></AppsCard>
        ))}
      </div>
    </div>
  );
};

export default Apps;
