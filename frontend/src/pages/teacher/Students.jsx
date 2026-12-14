import { useEffect, useState } from "react";
import api from "../../services/api";
import TeacherLayout from "../../layouts/TeacherLayout";


console.log("Teacher Students Page Loaded");


function Students() {


  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);



  // ===============================
  // Fetch Teacher Department Students
  // ===============================

  const fetchStudents = async () => {


    console.log("fetchStudents function started");


    try {


      console.log("Calling Teacher Students API");



      const res = await api.get("/teacher/students");



      console.log(
        "Students API Response:",
        res.data
      );



      if(res.data.success){


        setStudents(

          Array.isArray(res.data.students)

          ? res.data.students

          : []

        );


      }
      else{


        setStudents([]);


      }




    }

    catch(error){


      console.log(
        "Students API Error:",
        error.response?.data || error.message
      );


      setStudents([]);



    }

    finally{


      setLoading(false);



    }


  };







  // ===============================
  // Load Students On Page Open
  // ===============================


  useEffect(()=>{


    console.log(
      "Students useEffect Running"
    );


    fetchStudents();


  },[]);








  // ===============================
  // Search Filter
  // ===============================


  const filteredStudents = students.filter((student)=>{


    const value = search.toLowerCase();



    const name =
    student?.user?.name?.toLowerCase() || "";


    const email =
    student?.user?.email?.toLowerCase() || "";


    const roll =
    student?.rollNumber?.toLowerCase() || "";


    const department =
    student?.department?.toLowerCase() || "";


    const course =
    student?.course?.toLowerCase() || "";




    return (

      name.includes(value) ||

      email.includes(value) ||

      roll.includes(value) ||

      department.includes(value) ||

      course.includes(value)

    );


  });








  return (

    <TeacherLayout>


      <div
      style={{
        padding:"30px"
      }}
      >



        <h1>
          Department Students
        </h1>





        <div

        style={{

          background:"#0d6efd",

          color:"#fff",

          padding:"20px",

          borderRadius:"10px",

          width:"250px",

          marginBottom:"20px"

        }}

        >


          <h3>
            Total Students
          </h3>


          <h1>
            {students.length}
          </h1>


        </div>








        <input


        type="text"


        placeholder="Search Name, Email, Roll, Course"


        value={search}


        onChange={(e)=>setSearch(e.target.value)}


        style={{

          width:"350px",

          padding:"10px",

          marginBottom:"20px",

          borderRadius:"5px",

          border:"1px solid #ccc"

        }}


        />








        {


        loading ?


        (

          <h3>
            Loading Students...
          </h3>


        )


        :



        (



        <table


        style={{

          width:"100%",

          borderCollapse:"collapse",

          background:"#fff"

        }}


        >





        <thead>


        <tr

        style={{

          background:"#0d6efd",

          color:"#fff"

        }}


        >


        <th>#</th>

        <th>Name</th>

        <th>Email</th>

        <th>Roll No</th>

        <th>Department</th>

        <th>Course</th>

        <th>Semester</th>

        <th>Section</th>

        <th>Phone</th>


        </tr>


        </thead>







        <tbody>


        {


        filteredStudents.length > 0 ?



        filteredStudents.map((student,index)=>(



        <tr


        key={student._id}



        style={{


          textAlign:"center",

          borderBottom:"1px solid #ddd"


        }}



        >



        <td>
          {index+1}
        </td>



        <td>
          {student.user?.name || "-"}
        </td>



        <td>
          {student.user?.email || "-"}
        </td>



        <td>
          {student.rollNumber || "-"}
        </td>



        <td>
          {student.department || "-"}
        </td>



        <td>
          {student.course || "-"}
        </td>



        <td>
          {student.semester || "-"}
        </td>



        <td>
          {student.section || "-"}
        </td>



        <td>
          {student.phone || "-"}
        </td>



        </tr>



        ))



        :



        (


        <tr>


        <td

        colSpan="9"

        style={{

          padding:"20px",

          textAlign:"center"

        }}

        >


        No Students Found



        </td>


        </tr>


        )


        }



        </tbody>



        </table>


        )


        }



      </div>



    </TeacherLayout>


  );

}



export default Students;