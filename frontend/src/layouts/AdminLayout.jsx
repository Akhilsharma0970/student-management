import { Outlet } from "react-router-dom";

import Sidebar from "../components/common/Sidebar";
import Navbar from "../components/common/Navbar";


const AdminLayout = () => {

  return (

    <div 
      style={{
        display: "flex",
        minHeight: "100vh"
      }}
    >

      {/* Sidebar */}
      <Sidebar />


      {/* Main Area */}
      <div 
        style={{
          flex: 1
        }}
      >

        <Navbar />


        <div 
          style={{
            padding: "20px"
          }}
        >

          {/* Page will load here */}
          <Outlet />

        </div>


      </div>


    </div>

  );

};


export default AdminLayout;