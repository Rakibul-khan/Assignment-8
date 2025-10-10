import { toast, ToastContainer } from "react-toastify";
import downloadIcon from "../assets/downloadsIcon.png";
import starIcon from "../assets/starIcon.png";

const InstallAppCard = ({ app, setInstallApp }) => {
  const handleUninstall = () => {
    const removeApp = JSON.parse(localStorage.getItem("install"));
    const filterApp = removeApp.filter((p) => p.id !== app.id);
    localStorage.setItem("install", JSON.stringify(filterApp));
    setInstallApp(filterApp);
    alert("Successfully uninstall the App");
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
        <div className="flex  gap-3 ">
          <div>
            <img className="w-15 h-15 rounded-lg" src={app.image} alt="" />
          </div>
          <div>
            <h1 className="font-semibold text-lg">{app.title}</h1>
            <div className="flex">
              <span className="text-[#00d390] flex gap-2">
                <img className="h-6" src={downloadIcon} alt="" />
                <span>{app.downloads}B+</span>
              </span>
              <span className="mx-3 text-[#ff8811] flex gap-2">
                <img className="h-6" src={starIcon} alt="" />
                <span className="mr-1">{app.ratingAvg}</span>
              </span>
              <span className="text-[#6a7b89] flex">
                <span>{app.size}</span> MB
              </span>
            </div>
          </div>
        </div>
        <div>
          <button
            onClick={handleUninstall}
            className="btn btn-outline ml-2 bg-[#00d390] text-white"
          >
            Uninstall
          </button>
          <ToastContainer></ToastContainer>
        </div>
      </div>
    </div>
  );
};

export default InstallAppCard;
