import { Link, useNavigate } from "react-router-dom";

import {
  FaHome,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaClipboardCheck,
  FaBook,
  FaUser,
  FaSignOutAlt,
} from "react-icons/fa";

import { useAuth } from "../../context/AuthContext";



const Sidebar = () => {


  const navigate = useNavigate();

  const { logout } = useAuth();



  const handleLogout = () => {

    logout();

    navigate("/login");

  };



  return (

    <div
      style={{
        width:"250px",
        background:"#1e293b",
        color:"#fff",
        minHeight:"100vh",
        padding:"20px",
        display:"flex",
        flexDirection:"column",
      }}
    >


      <h2>
        Admin Panel
      </h2>


      <hr />



      {/* Dashboard */}

      <p>
        <Link
          to="/admin/dashboard"
          style={{color:"#fff"}}
        >
          <FaHome /> Dashboard
        </Link>
      </p>




      {/* Students */}

      <p>
        <Link
          to="/admin/students"
          style={{color:"#fff"}}
        >
          <FaUserGraduate /> Students
        </Link>
      </p>





      {/* Teachers */}

      <p>
        <Link
          to="/admin/teachers"
          style={{color:"#fff"}}
        >
          <FaChalkboardTeacher /> Teachers
        </Link>
      </p>





      {/* Teacher Attendance */}

      <p>
        <Link
          to="/admin/teacher-attendance"
          style={{color:"#fff"}}
        >
          <FaClipboardCheck /> Teacher Attendance
        </Link>
      </p>





      {/* Student Marks */}

      <p>
        <Link
          to="/admin/student-marks"
          style={{color:"#fff"}}
        >
          <FaBook /> Student Marks
        </Link>
      </p>





    






      {/* Logout */}

      <button
        onClick={handleLogout}
        style={{
          marginTop:"auto",
          padding:"10px",
          background:"#dc2626",
          color:"#fff",
          border:"none",
          borderRadius:"5px",
          cursor:"pointer",
        }}
      >

        <FaSignOutAlt /> Logout

      </button>



    </div>

  );

};



export default Sidebar;