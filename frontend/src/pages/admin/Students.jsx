import { useEffect, useState } from "react";
import api from "../../services/api";


const Students = () => {


  const [students, setStudents] = useState([]);

  const [search, setSearch] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [editingId, setEditingId] = useState(null);



  const [formData, setFormData] = useState({

    name: "",

    email: "",

    password: "",

    rollNumber: "",

    admissionNumber: "",

    course: "",

    department: "",

    semester: "",

    section: "",

    gender: "",

    dateOfBirth: "",

    phone: "",

    address: "",

    guardianName: "",

    guardianPhone: "",

    profileImage: "",

    status: "Active",

  });






  // ==========================
  // Fetch Students
  // ==========================

  const fetchStudents = async () => {

    try {

      const res = await api.get(
        "/admin/students"
      );


      setStudents(
        res.data.students || []
      );


    } catch(error) {

      console.log(error);

    }

  };






  useEffect(()=>{

    fetchStudents();

  },[]);







  // ==========================
  // Search Filter
  // ==========================

  const filteredStudents = students.filter(
    (student)=>{


      const keyword =
      search.toLowerCase();



      return (

        student.user?.name
        ?.toLowerCase()
        .includes(keyword)


        ||

        student.user?.email
        ?.toLowerCase()
        .includes(keyword)


        ||

        student.rollNumber
        ?.toLowerCase()
        .includes(keyword)


        ||

        student.department
        ?.toLowerCase()
        .includes(keyword)


      );


    }
  );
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

    rollNumber: "",

    admissionNumber: "",

    course: "",

    department: "",

    semester: "",

    section: "",

    gender: "",

    dateOfBirth: "",

    phone: "",

    address: "",

    guardianName: "",

    guardianPhone: "",

    profileImage: "",

    status: "Active",

  });



  setEditingId(null);


};









// ==========================
// Submit Student
// ==========================

const handleSubmit = async(e)=>{


  e.preventDefault();



  try{


    if(editingId){


      await api.put(

        `/admin/students/${editingId}`,

        formData

      );


      alert(
        "Student Updated Successfully"
      );


    }

    else{


      await api.post(

        "/admin/students",

        formData

      );


      alert(
        "Student Added Successfully"
      );


    }





    fetchStudents();


    resetForm();


    setShowForm(false);



  }

  catch(error){


    console.log(error);



    alert(

      error.response?.data?.message

      ||

      "Something went wrong"

    );


  }


};









// ==========================
// Edit Student
// ==========================

const handleEdit = (student)=>{


  setEditingId(student._id);


  setShowForm(true);



  setFormData({

    name:
    student.user?.name || "",


    email:
    student.user?.email || "",


    password:"",


    rollNumber:
    student.rollNumber || "",


    admissionNumber:
    student.admissionNumber || "",


    course:
    student.course || "",


    department:
    student.department || "",


    semester:
    student.semester || "",


    section:
    student.section || "",


    gender:
    student.gender || "",


    dateOfBirth:

    student.dateOfBirth

    ?

    student.dateOfBirth.substring(0,10)

    :

    "",



    phone:
    student.phone || "",



    address:
    student.address || "",



    guardianName:
    student.guardianName || "",



    guardianPhone:
    student.guardianPhone || "",



    profileImage:
    student.profileImage || "",



    status:
    student.status || "Active",


  });


};










// ==========================
// Delete Student
// ==========================

const handleDelete = async(id)=>{


  if(
    !window.confirm(
      "Delete this student?"
    )
  )
  return;



  try{


    await api.delete(

      `/admin/students/${id}`

    );



    fetchStudents();



    alert(
      "Student Deleted Successfully"
    );



  }

  catch(error){


    console.log(error);



    alert(
      "Unable to delete student"
    );


  }


};
return (

<div
style={{
padding:"20px"
}}
>


{/* Header */}

<div

style={{

display:"flex",

justifyContent:"space-between",

alignItems:"center",

marginBottom:"20px"

}}

>


<h2>
Student Management
</h2>




<button

onClick={()=>{


if(showForm){

resetForm();

}


setShowForm(!showForm);


}}

style={{

padding:"10px 18px",

background:"#2563eb",

color:"#fff",

border:"none",

borderRadius:"5px",

cursor:"pointer"

}}

>


{

showForm

?

"Close"

:

"+ Add Student"

}


</button>


</div>









{/* Student Form */}


{

showForm && (


<form onSubmit={handleSubmit}>




<input

type="text"

name="name"

placeholder="Student Name"

value={formData.name}

onChange={handleChange}

required

/>


<br/><br/>





<input

type="email"

name="email"

placeholder="Email"

value={formData.email}

onChange={handleChange}

required

/>


<br/><br/>





{

!editingId &&

<>

<input

type="password"

name="password"

placeholder="Password"

value={formData.password}

onChange={handleChange}

required

/>


<br/><br/>

</>

}







<input

name="rollNumber"

placeholder="Roll Number"

value={formData.rollNumber}

onChange={handleChange}

required

/>


<br/><br/>







<input

name="admissionNumber"

placeholder="Admission Number"

value={formData.admissionNumber}

onChange={handleChange}

/>


<br/><br/>







<input

name="course"

placeholder="Course"

value={formData.course}

onChange={handleChange}

required

/>


<br/><br/>







{/* Department Dropdown */}


<select

name="department"

value={formData.department}

onChange={handleChange}

required

style={{

width:"250px",

padding:"8px",

borderRadius:"5px",

border:"1px solid #ccc"

}}

>


<option value="">
Select Department
</option>


<option value="CSE">
CSE
</option>


<option value="IT">
IT
</option>


<option value="ECE">
ECE
</option>


<option value="Mechanical">
Mechanical
</option>


<option value="Civil">
Civil
</option>



</select>



<br/><br/>







<input

type="number"

name="semester"

placeholder="Semester"

value={formData.semester}

onChange={handleChange}

required

/>


<br/><br/>







<input

name="section"

placeholder="Section"

value={formData.section}

onChange={handleChange}

/>


<br/><br/>







<select

name="gender"

value={formData.gender}

onChange={handleChange}

required

>


<option value="">
Select Gender
</option>


<option>
Male
</option>


<option>
Female
</option>


<option>
Other
</option>


</select>



<br/><br/>







<label>
Date of Birth
</label>


<br/>


<input

type="date"

name="dateOfBirth"

value={formData.dateOfBirth}

onChange={handleChange}

required

/>


<br/><br/>







<input

name="phone"

placeholder="Phone"

value={formData.phone}

onChange={handleChange}

required

/>


<br/><br/>






<textarea

name="address"

placeholder="Address"

value={formData.address}

onChange={handleChange}

required

/>

<br/><br/>







<input

name="guardianName"

placeholder="Guardian Name"

value={formData.guardianName}

onChange={handleChange}

required

/>


<br/><br/>







<input

name="guardianPhone"

placeholder="Guardian Phone"

value={formData.guardianPhone}

onChange={handleChange}

required

/>


<br/><br/>






<button type="submit">

{

editingId

?

"Update Student"

:

"Add Student"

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


)


}
<hr />



{/* Search */}


<div

style={{

marginBottom:"20px"

}}

>


<input

type="text"

placeholder="Search Name, Email, Roll Number, Department"

value={search}

onChange={(e)=>setSearch(e.target.value)}

style={{

width:"350px",

padding:"10px",

border:"1px solid #ccc",

borderRadius:"5px"

}}

 />


</div>







{/* Student Table */}


<table

border="1"

width="100%"

cellPadding="10"

style={{

borderCollapse:"collapse",

textAlign:"center"

}}

>


<thead

style={{

background:"#0d6efd",

color:"#fff"

}}

>


<tr>


<th>
#
</th>


<th>
Name
</th>


<th>
Email
</th>


<th>
Roll Number
</th>


<th>
Course
</th>


<th>
Department
</th>


<th>
Semester
</th>


<th>
Status
</th>


<th>
Action
</th>


</tr>


</thead>






<tbody>


{

filteredStudents.length > 0 ?


filteredStudents.map(

(student,index)=>(


<tr key={student._id}>


<td>
{index+1}
</td>



<td>

{
student.user?.name || "-"
}

</td>




<td>

{
student.user?.email || "-"
}

</td>




<td>

{
student.rollNumber || "-"
}

</td>




<td>

{
student.course || "-"
}

</td>




<td>

{
student.department || "-"
}

</td>




<td>

{
student.semester || "-"
}

</td>




<td>

{
student.status || "Active"
}

</td>




<td>



<button

onClick={()=>handleEdit(student)}

style={{

background:"#0d6efd",

color:"#fff",

border:"none",

padding:"6px 12px",

borderRadius:"4px",

cursor:"pointer"

}}

>

Edit

</button>






<button

onClick={()=>handleDelete(student._id)}

style={{

marginLeft:"10px",

background:"#dc3545",

color:"#fff",

border:"none",

padding:"6px 12px",

borderRadius:"4px",

cursor:"pointer"

}}

>

Delete

</button>




</td>



</tr>


)


)


:


<tr>


<td

colSpan="9"

style={{

textAlign:"center"

}}

>

No Students Found

</td>


</tr>


}


</tbody>


</table>



</div>

);

};


export default Students;