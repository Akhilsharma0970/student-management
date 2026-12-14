import { useEffect, useState } from "react";
import api from "../../services/api";
import StudentLayout from "../../layouts/StudentLayout";


function Marks() {

  const [marks, setMarks] = useState([]);

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);



  const fetchMarks = async () => {

    try {

      const res = await api.get("/student/marks");


      if(res.data.success){

        setMarks(res.data.marks || []);

      }


    } catch(error){

      console.log(
        error.response?.data || error.message
      );

    }
    finally{

      setLoading(false);

    }

  };




  useEffect(()=>{

    fetchMarks();

  },[]);






  const filteredMarks = marks.filter((mark)=>{


    const value = search.toLowerCase();


    const course =
      mark.course?.toLowerCase() || "";


    const examType =
      mark.examType?.toLowerCase() || "";


    const remarks =
      mark.remarks?.toLowerCase() || "";



    return (

      course.includes(value)

      ||

      examType.includes(value)

      ||

      remarks.includes(value)

    );


  });







  if(loading){

    return(

      <StudentLayout>

        <div style={{padding:"30px"}}>

          <h2>
            Loading Marks...
          </h2>

        </div>

      </StudentLayout>

    );

  }







  return(

    <StudentLayout>


      <div style={{padding:"30px"}}>


        <h1>
          My Marks
        </h1>





        <div

          style={{

            background:"#198754",

            color:"#fff",

            padding:"20px",

            borderRadius:"10px",

            width:"250px",

            marginBottom:"20px"

          }}

        >

          <h3>
            Total Records
          </h3>

          <h1>
            {marks.length}
          </h1>


        </div>








        <input

          type="text"

          placeholder="Search by Course, Exam Type or Remarks"

          value={search}

          onChange={
            (e)=>setSearch(e.target.value)
          }


          style={{

            width:"320px",

            padding:"10px",

            marginBottom:"20px",

            borderRadius:"5px",

            border:"1px solid #ccc"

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

              <th>Course</th>

              <th>Exam Type</th>

              <th>Obtained</th>

              <th>Total</th>

              <th>Percentage</th>

              <th>Remarks</th>


            </tr>


          </thead>






          <tbody>


          {

          filteredMarks.length > 0 ?


          filteredMarks.map((mark,index)=>{


            const percentage =

            mark.totalMarks > 0

            ?

            (
              (mark.obtainedMarks /
              mark.totalMarks)
              *
              100

            ).toFixed(2)

            :

            0;




            return(


            <tr

              key={mark._id}

              style={{

                textAlign:"center",

                borderBottom:"1px solid #ddd"

              }}

            >



              <td>
                {index+1}
              </td>



              <td>
                {mark.course || "-"}
              </td>



              <td>
                {mark.examType || "-"}
              </td>



              <td>
                {mark.obtainedMarks}
              </td>



              <td>
                {mark.totalMarks}
              </td>



              <td>
                {percentage}%
              </td>



              <td>
                {mark.remarks || "-"}
              </td>



            </tr>


            );


          })



          :



          <tr>


            <td

              colSpan="7"

              style={{

                padding:"20px",

                textAlign:"center"

              }}

            >

              No Marks Available


            </td>


          </tr>


          }


          </tbody>


        </table>




      </div>


    </StudentLayout>

  );


}


export default Marks;