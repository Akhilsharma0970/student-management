import { useEffect, useState } from "react";
import api from "../../services/api";

const Teacher = () => {
  const API = "/admin/teachers";

  const [teachers, setTeachers] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

 const [formData, setFormData] = useState({
  name: "",
  email: "",
  password: "",
  employeeId: "",
  department: "",
  designation: "",
  qualification: "",
  experience: 0,
  gender: "Male",
  dateOfBirth: "",
  phone: "",
  address: "",
  salary: "",

  // Assigned Class
  assignedCourse: "",
  assignedSemester: "",
  assignedSection: "",

  joiningDate: "",
});
  // ==========================
  // Fetch Teachers
  // ==========================
  const fetchTeachers = async () => {
    try {
      const res = await api.get(API);
      setTeachers(res.data.teachers || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  // ==========================
  // Search
  // ==========================
  const filteredTeachers = teachers.filter((teacher) => {
    const keyword = search.toLowerCase();

    return (
      teacher.user?.name?.toLowerCase().includes(keyword) ||
      teacher.user?.email?.toLowerCase().includes(keyword) ||
      teacher.employeeId?.toLowerCase().includes(keyword) ||
      teacher.department?.toLowerCase().includes(keyword) ||
      teacher.assignedCourse?.toLowerCase().includes(keyword)
    );
  });

  // ==========================
  // Input Change
  // ==========================
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ==========================
  // Reset Form
  // ==========================
  const resetForm = () => {

  setFormData({
    name: "",
    email: "",
    password: "",
    employeeId: "",
    department: "",
    designation: "",
    qualification: "",
    experience: 0,
    gender: "Male",
    dateOfBirth: "",
    phone: "",
    address: "",
    salary: "",

    assignedCourse: "",
    assignedSemester: "",
    assignedSection: "",

    joiningDate: "",
  });

  setEditingId(null);

};

    
  // ==========================
  // Submit
  // ==========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await api.put(`${API}/${editingId}`, formData);

        alert("Teacher Updated Successfully");
      } else {
        await api.post(API, formData);

        alert("Teacher Added Successfully");
      }

      fetchTeachers();

      resetForm();

      setShowForm(false);
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Something went wrong"
      );
    }
  };

  // ==========================
  // Edit
  // ==========================
 const handleEdit = (teacher) => {
  setEditingId(teacher._id);
  setShowForm(true);

  setFormData({
    // User Details
    name: teacher.user?.name || "",
    email: teacher.user?.email || "",
    password: "",

    // Teacher Details
    employeeId: teacher.employeeId || "",
    department: teacher.department || "",
    designation: teacher.designation || "",
    qualification: teacher.qualification || "",
    experience: teacher.experience || 0,
    gender: teacher.gender || "Male",

    dateOfBirth: teacher.dateOfBirth
      ? teacher.dateOfBirth.substring(0, 10)
      : "",

    phone: teacher.phone || "",
    address: teacher.address || "",
    salary: teacher.salary || "",

    // Assigned Class
    assignedCourse: teacher.assignedCourse || "",
    assignedSemester: teacher.assignedSemester || "",
    assignedSection: teacher.assignedSection || "",

    // Joining Date
    joiningDate: teacher.joiningDate
      ? teacher.joiningDate.substring(0, 10)
      : "",
  });
};
  // ==========================
  // Delete
  // ==========================
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this teacher?")) return;

    try {
      await api.delete(`${API}/${id}`);

      fetchTeachers();
    } catch (error) {
      console.log(error);
    }
  };
  return (

<div style={{ padding: "20px" }}>

  {/* Header */}

  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "20px",
    }}
  >
    <h2>Teacher Management</h2>

    <button
      onClick={() => {
        if (showForm) {
          resetForm();
        }

        setShowForm(!showForm);
      }}
    >
      {showForm ? "Close" : "+ Add Teacher"}
    </button>

  </div>




  {/* ================= FORM ================= */}

  {showForm && (

<form onSubmit={handleSubmit}>

<h3>
Teacher Information
</h3>


<hr />

<br />

<input
name="name"
placeholder="Teacher Name"
value={formData.name}
onChange={handleChange}
required
/>

<br /><br />

<input
type="email"
name="email"
placeholder="Email"
value={formData.email}
onChange={handleChange}
required
/>

<br /><br />

{
!editingId &&

<input
type="password"
name="password"
placeholder="Password"
value={formData.password}
onChange={handleChange}
required
/>
}

<br /><br />

<input
name="employeeId"
placeholder="Employee ID"
value={formData.employeeId}
onChange={handleChange}
required
/>

<br /><br />

<select
name="department"
value={formData.department}
onChange={handleChange}
required
>

<option value="">
Select Department
</option>

<option>CSE</option>
<option>IT</option>
<option>ECE</option>
<option>Mechanical</option>
<option>Civil</option>

</select>

<br /><br />

<input
name="designation"
placeholder="Designation"
value={formData.designation}
onChange={handleChange}
required
/>

<br /><br />

<input
name="qualification"
placeholder="Qualification"
value={formData.qualification}
onChange={handleChange}
required
/>

<br /><br />

<input
type="number"
name="experience"
placeholder="Experience"
value={formData.experience}
onChange={handleChange}
/>

<br /><br />

<select
name="gender"
value={formData.gender}
onChange={handleChange}
required
>

<option>Male</option>
<option>Female</option>
<option>Other</option>

</select>

<br /><br />
<label>Date of Birth</label>
<input
type="date"
name="dateOfBirth"
value={formData.dateOfBirth}
onChange={handleChange}
required
/>

<br /><br />

<input
name="phone"
placeholder="Phone Number"
value={formData.phone}
onChange={handleChange}
required
/>

<br /><br />

<input
name="address"
placeholder="Address"
value={formData.address}
onChange={handleChange}
required
/>

<br /><br />

<input
type="number"
name="salary"
placeholder="Salary"
value={formData.salary}
onChange={handleChange}
required
/>

<br /><br />
<h3>
Assigned Class
</h3>

<hr />

<br />

<select
name="assignedCourse"
value={formData.assignedCourse}
onChange={handleChange}
required
>

<option value="">
Select Course
</option>

<option>BCA</option>
<option>BBA</option>
<option>B.Com</option>
<option>B.Sc</option>
<option>MCA</option>

</select>

<br /><br />

<select
name="assignedSemester"
value={formData.assignedSemester}
onChange={handleChange}
required
>

<option value="">
Semester
</option>

<option value="1">1</option>
<option value="2">2</option>
<option value="3">3</option>
<option value="4">4</option>
<option value="5">5</option>
<option value="6">6</option>
<option value="7">7</option>
<option value="8">8</option>

</select>

<br /><br />

<select
name="assignedSection"
value={formData.assignedSection}
onChange={handleChange}
required
>

<option value="">
Section
</option>

<option>A</option>
<option>B</option>
<option>C</option>

</select>

<br /><br />
<label>Joining Date</label>
<input
type="date"
name="joiningDate"
value={formData.joiningDate}
onChange={handleChange}
/>

<br /><br />

<button type="submit">

{
editingId
?
"Update Teacher"
:
"Add Teacher"
}

</button>

<button
type="button"
onClick={()=>{
resetForm();
setShowForm(false);
}}
style={{
marginLeft:"10px"
}}
>

Cancel

</button>

</form>

)}
<hr />

{/* ================= Search ================= */}

<div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "20px",
    marginBottom: "20px",
  }}
>
  <input
    type="text"
    placeholder="🔍 Search Teacher..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    style={{
      width: "350px",
      padding: "10px",
      border: "1px solid #ccc",
      borderRadius: "5px",
      fontSize: "15px",
    }}
  />
</div>

{/* ================= Teacher Table ================= */}

<table
  border="1"
  cellPadding="10"
  width="100%"
  style={{
    borderCollapse: "collapse",
    textAlign: "center",
  }}
>

<thead style={{ background: "#0d6efd", color: "#fff" }}>

<tr>

<th>#</th>

<th>Name</th>

<th>Email</th>

<th>Employee ID</th>

<th>Department</th>

<th>Designation</th>

<th>Course</th>

<th>Semester</th>

<th>Section</th>

<th>Phone</th>

<th>Action</th>

</tr>

</thead>

<tbody>

{
filteredTeachers.length > 0 ?

filteredTeachers.map((teacher,index)=>(

<tr key={teacher._id}>

<td>
{index+1}
</td>

<td>
{teacher.user?.name}
</td>

<td>
{teacher.user?.email}
</td>

<td>
{teacher.employeeId}
</td>

<td>
{teacher.department}
</td>

<td>
{teacher.designation}
</td>

<td>
{teacher.assignedCourse}
</td>

<td>
{teacher.assignedSemester}
</td>

<td>
{teacher.assignedSection}
</td>

<td>
{teacher.phone}
</td>

<td>

<button
onClick={()=>handleEdit(teacher)}
style={{
background:"#0d6efd",
color:"#fff",
border:"none",
padding:"7px 14px",
borderRadius:"4px",
cursor:"pointer"
}}
>
Edit
</button>

<button
onClick={()=>handleDelete(teacher._id)}
style={{
marginLeft:"8px",
background:"#dc3545",
color:"#fff",
border:"none",
padding:"7px 14px",
borderRadius:"4px",
cursor:"pointer"
}}
>
Delete
</button>

</td>

</tr>

))

:

<tr>

<td colSpan="11">

No Teachers Found

</td>

</tr>

}

</tbody>

</table>

</div>

);

};

export default Teacher;