import downloadIcon from "../assets/downloadsIcon.png";
import starIcon from "../assets/starIcon.png";

const InstallAppCard = ({ app, installApp, setInstallApp }) => {
  const handleUninstall = () => {
    const removeInstallApp = installApp.filter((a) => a.id !== app.id);
    // console.log(removeInstallApp);
    const findRemoveItem = removeInstallApp.find((f) => f.id == app.id);
    console.log(findRemoveItem);
    alert("uninstall successfully");
  };
  return (
    <div
      className="w-11/12
      mx-auto rounded-xl"
    >
      <div
        className="
        bg-white 
         flex justify-between items-center p-3 rounded-lg"
      >
        <div className="flex gap-3 ">
          <div>
            <img className="w-15 h-15 rounded-lg" src={app.image} alt="" />
          </div>
          <div>
            <h1 className="font-semibold text-lg">{app.title}</h1>
            <div className="flex">
              <span className="text-[#00d390] flex gap-2">
                <img src={downloadIcon} alt="" />
                <span>{app.downloads}</span>
              </span>
              <span className="mx-3 text-[#ff8811] flex gap-2">
                <img src={starIcon} alt="" />
                <span>{app.ratingAvg}</span>
              </span>
              <span className="text-[#6a7b89]">{app.size} MB</span>
            </div>
          </div>
        </div>
        <div>
          <button
            onClick={handleUninstall}
            className="btn btn-outline bg-[#00d390] text-white"
          >
            Uninstall
          </button>
        </div>
      </div>
    </div>
  );
};

export default InstallAppCard;
