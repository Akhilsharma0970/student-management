import { useEffect, useState } from "react";
import api from "../../services/api";
import TeacherLayout from "../../layouts/TeacherLayout";


function Attendance() {


  const [students, setStudents] = useState([]);

  const [attendance, setAttendance] = useState({});

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);

  const [submitting, setSubmitting] = useState(false);


  // ==============================
  // Manual Date (No Future Date)
  // ==============================

  const today = new Date()
    .toISOString()
    .split("T")[0];


  const [selectedDate, setSelectedDate] = useState(today);




  // ==============================
  // Fetch Students
  // ==============================

  const fetchStudents = async()=>{

    try{

      const res = await api.get(
        "/teacher/students"
      );


      if(res.data.success){

        setStudents(
          res.data.students || []
        );

      }
      else{

        setStudents([]);

      }


    }
    catch(error){

      console.log(
        error.response?.data ||
        error.message
      );

      setStudents([]);

    }
    finally{

      setLoading(false);

    }

  };





  useEffect(()=>{

    fetchStudents();

  },[]);






  // ==============================
  // Change Status
  // ==============================

  const handleStatusChange = (
    studentId,
    status
  )=>{


    setAttendance((prev)=>({

      ...prev,

      [studentId]:status

    }));

  };







  // ==============================
  // Search
  // ==============================

  const filteredStudents =
  students.filter((student)=>{


    const value =
    search.toLowerCase();


    return(

      student.user?.name
      ?.toLowerCase()
      .includes(value)


      ||

      student.rollNumber
      ?.toLowerCase()
      .includes(value)


      ||

      student.course
      ?.toLowerCase()
      .includes(value)

    );


  });







  // ==============================
  // Submit Attendance
  // ==============================

  const handleSubmit = async()=>{


    try{


      setSubmitting(true);



      const attendanceData =

      filteredStudents.map(
        (student)=>({

          studentId:
          student._id,


          status:
          attendance[student._id]
          ||
          "Present"

        })
      );





      const response =

      await api.post(

        "/attendance",

        {

          attendance:
          attendanceData,


          date:
          selectedDate

        }

      );





      if(response.data.success){


        alert(
          "Attendance saved successfully"
        );


        setAttendance({});


      }
      else{


        alert(
          response.data.message
        );


      }



    }
    catch(error){


      console.log(
        error.response?.data ||
        error.message
      );


      alert(

        error.response?.data?.message
        ||
        "Attendance failed"

      );


    }
    finally{

      setSubmitting(false);

    }


  };









  if(loading){


    return(

      <TeacherLayout>

        <h2
        style={{
          padding:"30px"
        }}
        >

          Loading...

        </h2>


      </TeacherLayout>

    );

  }









return(


<TeacherLayout>


<div
style={{
padding:"30px"
}}
>


<h1>
Student Attendance
</h1>





{/* ===========================
    Date Picker
=========================== */}


<input

type="date"

value={selectedDate}


/*
 IMPORTANT:
 This blocks future dates
*/

max={today}


onChange={(e)=>{


  setSelectedDate(
    e.target.value
  );


}}



style={{

width:"200px",

padding:"10px",

margin:"20px 10px 20px 0",

border:"1px solid #ccc",

borderRadius:"5px"

}}


/>







{/* Search */}


<input

type="text"

placeholder="Search Name, Roll No or Course"


value={search}


onChange={(e)=>
setSearch(e.target.value)
}



style={{

width:"350px",

padding:"10px",

margin:"20px 0",

border:"1px solid #ccc",

borderRadius:"5px"

}}


/>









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

<th>Roll No</th>

<th>Course</th>

<th>Status</th>


</tr>


</thead>







<tbody>


{

filteredStudents.length > 0 ?


filteredStudents.map(

(student,index)=>(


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

{
student.user?.name
||
"-"
}

</td>




<td>

{
student.rollNumber
||
"-"
}

</td>




<td>

{
student.course
||
"-"
}

</td>





<td>


<select


value={

attendance[student._id]
||
"Present"

}



onChange={(e)=>

handleStatusChange(

student._id,

e.target.value

)

}



style={{

padding:"6px",

borderRadius:"5px"

}}


>



<option value="Present">
Present
</option>


<option value="Absent">
Absent
</option>


<option value="Late">
Late
</option>


<option value="Leave">
Leave
</option>



</select>



</td>



</tr>



)


)


:


<tr>

<td

colSpan="5"

style={{

padding:"20px",

textAlign:"center"

}}

>

No Students Found

</td>

</tr>


}


</tbody>



</table>







<button


onClick={handleSubmit}


disabled={submitting}



style={{

marginTop:"20px",

padding:"12px 25px",

background:"#198754",

color:"#fff",

border:"none",

borderRadius:"6px",

cursor:"pointer"

}}



>


{

submitting

?

"Submitting..."

:

"Submit Attendance"

}


</button>





</div>


</TeacherLayout>


);


}


export default Attendance;