import React from "react";
import SideBar from "./SideBar";

function Layout({ children }) {
  return (
    <div className="flex">
      <SideBar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        {children}
      </div>
    </div>
  );
}

export default Layout;