import { useEffect, useState } from "react";
import api from "../../services/api";
import TeacherLayout from "../../layouts/TeacherLayout";


function Marks() {

  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [examType, setExamType] = useState("Assignment");
  const [marksData, setMarksData] = useState({});
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);



  // Fetch Students
  const fetchStudents = async () => {

    try {

      const res = await api.get("/teacher/students");


      if(res.data.success){

        setStudents(res.data.students || []);

      }
      else{

        setStudents([]);

      }


    } catch(error){

      console.log(
        error.response?.data || error.message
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






  // Handle Input
  const handleChange = (
    studentId,
    field,
    value
  )=>{


    setMarksData((prev)=>({

      ...prev,

      [studentId]:{

        ...prev[studentId],

        [field]:value

      }

    }));

  };







  // Search
  const filteredStudents = students.filter(
    (student)=>{


      const value =
      search.toLowerCase();



      return (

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


    }
  );







  // Upload Marks
  const handleSubmit = async()=>{


    try{


      setUploading(true);



      for(const student of filteredStudents){


        const mark =
        marksData[student._id];



        if(
          !mark ||
          mark.obtainedMarks === "" ||
          mark.obtainedMarks === undefined ||
          mark.totalMarks === "" ||
          mark.totalMarks === undefined
        ){

          alert(
            `Please enter marks for ${student.user?.name}`
          );

          setUploading(false);

          return;

        }



        if(
          Number(mark.obtainedMarks) >
          Number(mark.totalMarks)
        ){

          alert(
            `${student.user?.name}: Obtained marks cannot be greater than total marks`
          );

          setUploading(false);

          return;

        }






        await api.post(
          "/marks",
          {

            student: student._id,

            course: student.course,

            examType,

            obtainedMarks:
            Number(mark.obtainedMarks),


            totalMarks:
            Number(mark.totalMarks),


            remarks:
            mark.remarks || ""

          }
        );


      }





      alert(
        "Marks uploaded successfully"
      );



      setMarksData({});



      setUploading(false);



    }
    catch(error){


      console.log(
        error.response?.data ||
        error.message
      );


      alert(
        error.response?.data?.message ||
        "Failed to upload marks"
      );


      setUploading(false);


    }


  };







  if(loading){

    return(

      <TeacherLayout>

        <h2 style={{padding:"30px"}}>
          Loading Students...
        </h2>

      </TeacherLayout>

    );

  }








  return(

    <TeacherLayout>


      <div style={{padding:"30px"}}>


        <h1>
          Upload Student Marks
        </h1>





        <div
        style={{

          display:"flex",

          gap:"15px",

          margin:"20px 0",

          flexWrap:"wrap"

        }}
        >


          <input

          type="text"

          placeholder="Search Name, Roll No, Course"

          value={search}

          onChange={
            (e)=>setSearch(e.target.value)
          }


          style={{

            width:"300px",

            padding:"10px",

            border:"1px solid #ccc",

            borderRadius:"5px"

          }}

          />





          <select

          value={examType}

          onChange={
            (e)=>setExamType(e.target.value)
          }

          style={{

            padding:"10px",

            borderRadius:"5px"

          }}

          >

            <option value="Assignment">
              Assignment
            </option>


            <option value="Quiz">
              Quiz
            </option>


            <option value="Mid Term">
              Mid Term
            </option>


            <option value="Final Exam">
              Final Exam
            </option>


          </select>


        </div>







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

          <th>Obtained Marks</th>

          <th>Total Marks</th>

          <th>Remarks</th>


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

        {student.user?.name || "-"}

        </td>



        <td>

        {student.rollNumber || "-"}

        </td>



        <td>

        {student.course || "-"}

        </td>







        <td>

        <input

        type="number"

        min="0"

        step="1"

        placeholder="Obtained"


        value={
          marksData[student._id]
          ?.obtainedMarks ?? ""
        }


        onChange={(e)=>

          handleChange(

            student._id,

            "obtainedMarks",

            e.target.value

          )

        }


        style={{

          width:"100px",

          padding:"8px"

        }}

        />

        </td>








        <td>

        <input

        type="number"

        min="1"

        step="1"

        placeholder="Total"


        value={
          marksData[student._id]
          ?.totalMarks ?? ""
        }



        onChange={(e)=>

          handleChange(

            student._id,

            "totalMarks",

            e.target.value

          )

        }


        style={{

          width:"100px",

          padding:"8px"

        }}

        />

        </td>







        <td>


        <input

        type="text"

        placeholder="Remarks"


        value={
          marksData[student._id]
          ?.remarks ?? ""
        }



        onChange={(e)=>

          handleChange(

            student._id,

            "remarks",

            e.target.value

          )

        }



        style={{

          padding:"8px"

        }}

        />



        </td>






        </tr>


        )


        )

        :


        <tr>

        <td

        colSpan="7"

        style={{

          textAlign:"center",

          padding:"20px"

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

        disabled={uploading}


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

        uploading

        ?

        "Uploading..."

        :

        "Upload Marks"

        }


        </button>





      </div>


    </TeacherLayout>

  );


}


export default Marks;