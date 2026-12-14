import { useEffect, useState } from "react";
import api from "../../services/api";
import StudentLayout from "../../layouts/StudentLayout";


function Attendance() {


  const [attendance, setAttendance] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);



  const fetchAttendance = async () => {

    try {


      const res = await api.get("/student/attendance");


      console.log(
        "Attendance Data:",
        JSON.stringify(res.data, null, 2)
      );



      if (res.data.success) {

        setAttendance(
          res.data.attendance || []
        );

      }



    } catch(error) {


      console.log(
        error.response?.data || error.message
      );


    } finally {

      setLoading(false);

    }

  };





  useEffect(()=>{

    fetchAttendance();

  },[]);






  const filteredAttendance = attendance.filter((item)=>{


    const date = item.date
      ?
      new Date(item.date)
      .toLocaleDateString()
      .toLowerCase()
      :
      "";



    const status =
      item.status?.toLowerCase() || "";




    return (

      date.includes(search.toLowerCase()) ||

      status.includes(search.toLowerCase())

    );


  });






  const presentCount = attendance.filter(
    a => a.status === "Present"
  ).length;



  const absentCount = attendance.filter(
    a => a.status === "Absent"
  ).length;







  if(loading){


    return (

      <StudentLayout>

        <h2 style={{padding:"30px"}}>
          Loading Attendance...
        </h2>

      </StudentLayout>

    );


  }









  return (

    <StudentLayout>


      <div style={{padding:"30px"}}>


        <h1>
          My Attendance
        </h1>





        <div
          style={{
            display:"flex",
            gap:"20px",
            marginBottom:"20px"
          }}
        >




          <div
            style={{
              background:"#0d6efd",
              color:"white",
              padding:"20px",
              borderRadius:"10px",
              width:"220px"
            }}
          >

            <h3>
              Total Classes
            </h3>

            <h1>
              {attendance.length}
            </h1>

          </div>






          <div
            style={{
              background:"#198754",
              color:"white",
              padding:"20px",
              borderRadius:"10px",
              width:"220px"
            }}
          >

            <h3>
              Present
            </h3>

            <h1>
              {presentCount}
            </h1>

          </div>








          <div
            style={{
              background:"#dc3545",
              color:"white",
              padding:"20px",
              borderRadius:"10px",
              width:"220px"
            }}
          >

            <h3>
              Absent
            </h3>


            <h1>
              {absentCount}
            </h1>

          </div>





        </div>









        <input


          type="text"


          placeholder="Search Date / Status"



          value={search}



          onChange={(e)=>setSearch(e.target.value)}



          style={{

            width:"300px",

            padding:"10px",

            marginBottom:"20px"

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


              <th>
                #
              </th>


              <th>
                Date
              </th>


              <th>
                Status
              </th>


              <th>
                Teacher
              </th>


            </tr>


          </thead>







          <tbody>


          {

            filteredAttendance.length > 0


            ?


            filteredAttendance.map(

              (item,index)=>(


              <tr

                key={item._id}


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

                    item.date

                    ?

                    new Date(item.date)
                    .toLocaleDateString()

                    :

                    "-"

                  }


                </td>








                <td>


                  <span

                    style={{

                      color:

                      item.status==="Present"

                      ?

                      "green"

                      :

                      item.status==="Absent"

                      ?

                      "red"

                      :

                      "orange",


                      fontWeight:"bold"

                    }}

                  >

                    {item.status}


                  </span>


                </td>









                <td>


                  {

                    item.teacher?.user?.name

                    ||

                    item.teacher?.name

                    ||

                    "-"

                  }


                </td>





              </tr>


              )

            )


            :



            <tr>


              <td

                colSpan="4"

                style={{

                  textAlign:"center",

                  padding:"20px"

                }}

              >

                No Attendance Found


              </td>


            </tr>


          }



          </tbody>





        </table>





      </div>



    </StudentLayout>


  );

}



export default Attendance;