import { useEffect, useState } from "react";
import api from "../../services/api";


const StudentMarks = () => {


  const [marks, setMarks] = useState([]);


  const [nameInput, setNameInput] = useState("");
  const [emailInput, setEmailInput] = useState("");

  const [nameSearch, setNameSearch] = useState("");
  const [emailSearch, setEmailSearch] = useState("");


  const [courseInput, setCourseInput] = useState("");
  const [departmentInput, setDepartmentInput] = useState("");

  const [courseSearch, setCourseSearch] = useState("");
  const [departmentSearch, setDepartmentSearch] = useState("");





  const fetchMarks = async()=>{

    try{

      const res = await api.get("/marks");

      console.log(res.data);

      if(res.data.success){

        setMarks(res.data.marks || []);

      }


    }
    catch(error){

      console.log(
        error.response?.data || error.message
      );

    }

  };





  useEffect(()=>{

    fetchMarks();

  },[]);






  const handleSearch = ()=>{

    setNameSearch(nameInput);
    setEmailSearch(emailInput);

    setCourseSearch(courseInput);
    setDepartmentSearch(departmentInput);

  };






  const handleReset = ()=>{


    setNameInput("");
    setEmailInput("");

    setCourseInput("");
    setDepartmentInput("");


    setNameSearch("");
    setEmailSearch("");

    setCourseSearch("");
    setDepartmentSearch("");


  };






  const getGrade = (obtained,total)=>{


    const percentage =
    (obtained / total) * 100;


    if(percentage >= 90)
      return "A+";

    if(percentage >= 80)
      return "A";

    if(percentage >= 70)
      return "B";

    if(percentage >= 60)
      return "C";

    if(percentage >= 50)
      return "D";

    return "F";

  };







  const filteredMarks = marks.filter((item)=>{


    const name =
    item.student?.user?.name?.toLowerCase() || "";


    const email =
    item.student?.user?.email?.toLowerCase() || "";


    const course =
    item.course?.toLowerCase() || "";


    const department =
    item.student?.department?.toLowerCase() || "";



    return (

      name.includes(
        nameSearch.toLowerCase()
      )

      &&

      email.includes(
        emailSearch.toLowerCase()
      )

      &&

      course.includes(
        courseSearch.toLowerCase()
      )

      &&

      department.includes(
        departmentSearch.toLowerCase()
      )

    );


  });






  return (

    <div>


      <h2>
        Student Marks
      </h2>




      <div
      style={{
        display:"flex",
        gap:"10px",
        flexWrap:"wrap",
        marginBottom:"20px"
      }}
      >



      <input
      placeholder="Search Student Name"
      value={nameInput}
      onChange={(e)=>setNameInput(e.target.value)}
      />


      <input
      placeholder="Search Email"
      value={emailInput}
      onChange={(e)=>setEmailInput(e.target.value)}
      />


      <input
      placeholder="Search Course"
      value={courseInput}
      onChange={(e)=>setCourseInput(e.target.value)}
      />


      <input
      placeholder="Search Department"
      value={departmentInput}
      onChange={(e)=>setDepartmentInput(e.target.value)}
      />



      <button onClick={handleSearch}>
        Search
      </button>



      <button onClick={handleReset}>
        Reset
      </button>


      </div>








      <table
      border="1"
      width="100%"
      style={{
        borderCollapse:"collapse"
      }}
      >


      <thead>

      <tr>

      <th>Name</th>

      <th>Email</th>

      <th>Course</th>

      <th>Department</th>

      <th>Exam Type</th>

      <th>Obtained Marks</th>

      <th>Total Marks</th>

      <th>Percentage</th>

      <th>Grade</th>

      <th>Remarks</th>


      </tr>

      </thead>





      <tbody>


      {
        filteredMarks.length > 0 ?


        filteredMarks.map((item)=>(


        <tr key={item._id}>


        <td>
        {item.student?.user?.name || "-"}
        </td>



        <td>
        {item.student?.user?.email || "-"}
        </td>



        <td>
        {item.course || "-"}
        </td>




        <td>
        {item.student?.department || "-"}
        </td>





        <td>
        {item.examType}
        </td>




        <td>
        {item.obtainedMarks}
        </td>




        <td>
        {item.totalMarks}
        </td>





        <td>

        {
          (
          (item.obtainedMarks /
          item.totalMarks)
          *
          100
          ).toFixed(2)
        }%

        </td>





        <td>

        {
          getGrade(
            item.obtainedMarks,
            item.totalMarks
          )
        }

        </td>





        <td>
        {item.remarks || "-"}
        </td>



        </tr>


        ))



        :


        <tr>

        <td colSpan="10">
          No Marks Found
        </td>


        </tr>


      }


      </tbody>


      </table>


    </div>

  );


};


export default StudentMarks;