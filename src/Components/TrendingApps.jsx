import React from "react";
import { Link, useLoaderData } from "react-router";
import AppsCard from "./AppsCard";

const TrendingApps = () => {
  const apps = useLoaderData();
  const trendingApps = apps.slice(0, 8);
  return (
    <div>
      <h1 className="font-semibold text-3xl text-center mt-4">Trending Apps</h1>
      <p className="text-center my-2">
        Explore All Trending Apps on the Market developed by us
      </p>
      <div className="grid grid-cols-4 gap-3 w-11/12 mx-auto">
        {trendingApps.map((app) => (
          <AppsCard key={app.id} app={app}></AppsCard>
        ))}
      </div>
      <div className="flex items-center justify-center mt-5 ">
        <Link
          to="/apps"
          className="btn btn-outline text-center px-8 bg-blue-600 text-white "
        >
          Show All
        </Link>
      </div>
    </div>
  );
};

export default TrendingApps;
