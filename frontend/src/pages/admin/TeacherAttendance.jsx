import { useEffect, useState } from "react";
import api from "../../services/api";


const TeacherAttendance = () => {


  const [teachers, setTeachers] = useState([]);

  const [attendance, setAttendance] = useState([]);


  const [form, setForm] = useState({

    teacher: "",
    date: "",
    status: "Present"

  });





  // ==========================
  // Fetch Teachers
  // ==========================

  const fetchTeachers = async () => {

    try {

      const res = await api.get("/admin/teachers");


      setTeachers(
        res.data.teachers || res.data
      );


    } catch(error) {

      console.log(
        "Teacher Fetch Error:",
        error
      );

    }

  };






  // ==========================
  // Fetch Attendance
  // ==========================

  const fetchAttendance = async () => {

    try {

      const res = await api.get(
        "/teacher-attendance"
      );


      setAttendance(
        res.data.attendance || []
      );


    } catch(error) {

      console.log(
        "Attendance Fetch Error:",
        error
      );

    }

  };






  useEffect(() => {

    fetchTeachers();

    fetchAttendance();

  }, []);







  // ==========================
  // Input Change
  // ==========================

  const handleChange = (e) => {


    setForm({

      ...form,

      [e.target.name]: e.target.value

    });


  };







  // ==========================
  // Mark Attendance
  // ==========================

  const markAttendance = async(e) => {

    e.preventDefault();


    try {


      await api.post(
        "/teacher-attendance",
        form
      );



      alert(
        "Teacher attendance marked successfully"
      );



      setForm({

        teacher:"",
        date:"",
        status:"Present"

      });



      fetchAttendance();



    } catch(error) {


      console.log(error);


      alert(

        error.response?.data?.message ||
        "Attendance failed"

      );


    }


  };








  return (


    <div>


      <h2>
        Teacher Attendance
      </h2>




      {/* Attendance Form */}

      <form
        onSubmit={markAttendance}
      >



        <select

          name="teacher"

          value={form.teacher}

          onChange={handleChange}

          required

        >


          <option value="">
            Select Teacher
          </option>



          {
            teachers.map((teacher)=>(


              <option

                key={teacher._id}

                value={teacher._id}

              >


                {
                  teacher.user?.name ||
                  teacher.name
                }


              </option>


            ))
          }



        </select>





        <br/><br/>





        <input

          type="date"

          name="date"

          value={form.date}

          onChange={handleChange}

          required

        />





        <br/><br/>





        <select

          name="status"

          value={form.status}

          onChange={handleChange}

        >


          <option value="Present">
            Present
          </option>


          <option value="Absent">
            Absent
          </option>


          <option value="Leave">
            Leave
          </option>


        </select>





        <br/><br/>





        <button type="submit">

          Mark Attendance

        </button>




      </form>







      <hr/>






      <h3>
        Attendance Records
      </h3>






      <table
        border="1"
        width="100%"
      >


        <thead>

          <tr>

            <th>
              Teacher
            </th>


            <th>
              Date
            </th>


            <th>
              Status
            </th>


            <th>
              Marked By
            </th>


          </tr>


        </thead>





        <tbody>


        {

          attendance.map((item)=>(


            <tr
              key={item._id}
            >


              <td>

                {
                  item.teacher?.user?.name ||
                  "Unknown"
                }

              </td>





              <td>

                {
                  new Date(
                    item.date
                  ).toLocaleDateString()
                }

              </td>





              <td>

                {
                  item.status
                }

              </td>





              <td>

                {
                  item.markedBy?.name ||
                  "-"
                }

              </td>




            </tr>


          ))


        }



        </tbody>



      </table>





    </div>


  );


};



export default TeacherAttendance;