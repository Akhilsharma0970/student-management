import { useEffect, useState } from "react";
import api from "../../services/api";
import AdminLayout from "../../layouts/AdminLayout";


function Marks() {


  const [marks, setMarks] = useState([]);

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);



  // Fetch Marks From Database
  const fetchMarks = async()=>{

    try{


      const res = await api.get("/marks");


      if(res.data.success){

        setMarks(res.data.marks || []);

      }


    }
    catch(error){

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






  // Search Filter
  const filteredMarks = marks.filter((mark)=>{


    const value = search.toLowerCase();



    return (

      mark.student?.user?.name
      ?.toLowerCase()
      .includes(value)


      ||

      mark.student?.rollNumber
      ?.toLowerCase()
      .includes(value)


      ||

      mark.course
      ?.toLowerCase()
      .includes(value)


      ||

      mark.examType
      ?.toLowerCase()
      .includes(value)

    );


  });








  if(loading){


    return(

      <AdminLayout>

        <h2 style={{padding:"30px"}}>
          Loading Marks...
        </h2>


      </AdminLayout>

    );


  }






  return(


    <AdminLayout>


      <div style={{padding:"30px"}}>


        <h1>
          Student Marks
        </h1>





        <input

        type="text"

        placeholder="Search Student, Roll No, Course"

        value={search}

        onChange={
          (e)=>setSearch(e.target.value)
        }


        style={{

          width:"320px",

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

            <th>Student Name</th>

            <th>Roll Number</th>

            <th>Course</th>

            <th>Exam Type</th>

            <th>Obtained Marks</th>

            <th>Total Marks</th>

            <th>Percentage</th>

            <th>Teacher</th>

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
              *100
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
                {
                mark.student?.user?.name
                ||
                "-"
                }
              </td>




              <td>
                {
                mark.student?.rollNumber
                ||
                "-"
                }
              </td>





              <td>
                {
                mark.course
                ||
                "-"
                }
              </td>






              <td>
                {
                mark.examType
                }
              </td>





              <td>
                {
                mark.obtainedMarks
                }
              </td>





              <td>
                {
                mark.totalMarks
                }
              </td>






              <td>
                {percentage}%
              </td>







              <td>

              {
              mark.teacher?.user?.name
              ||
              "-"
              }

              </td>






              <td>

              {
              mark.remarks
              ||
              "-"
              }

              </td>





            </tr>


            );


          })



          :



          <tr>

            <td

            colSpan="10"

            style={{

              textAlign:"center",

              padding:"20px"

            }}

            >

              No Marks Found


            </td>


          </tr>


        }



        </tbody>


        </table>





      </div>


    </AdminLayout>


  );


}



export default Marks;