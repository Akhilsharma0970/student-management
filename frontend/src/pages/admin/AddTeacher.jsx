import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import AdminLayout from "../../layouts/AdminLayout";


const AddTeacher = () => {

  const navigate = useNavigate();


  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    subject: "",
    department: "",
  });


  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };


  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await api.post(
        "/admin/teachers",
        formData
      );


      alert(
        res.data.message || "Teacher added successfully"
      );


      // Clear form
      setFormData({
        name:"",
        email:"",
        password:"",
        phone:"",
        subject:"",
        department:"",
      });


      // Stay in admin area
      navigate("/admin/teachers");


    } catch(error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Failed to add teacher"
      );

    }

  };


  return (

    <AdminLayout>

      <div>

        <h2>Add Teacher</h2>


        <form onSubmit={handleSubmit}>


          <input
            type="text"
            name="name"
            placeholder="Teacher Name"
            value={formData.name}
            onChange={handleChange}
            required
          />


          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />


          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />


          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
          />


          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
          />


          <input
            type="text"
            name="department"
            placeholder="Department"
            value={formData.department}
            onChange={handleChange}
          />


          <button type="submit">
            Add Teacher
          </button>


        </form>

      </div>

    </AdminLayout>

  );

};


export default AddTeacher;