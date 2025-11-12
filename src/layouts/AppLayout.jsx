import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

const AppLayout = () => {
  return (
    <div className="flex ">
      <Sidebar />
      <main className="flex-1 flex justify-center items-start p-8 lg:p-4 max-h-screen transition-all duration-300 lg:ml-80 ml-0">
        <div >
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AppLayout;
