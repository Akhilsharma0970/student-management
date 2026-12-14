const StudentAttendance = require("../models/StudentAttendance");
const Student = require("../models/Student");
const Teacher = require("../models/Teacher");


// ======================================
// Mark Student Attendance (Teacher)
// ======================================
const markStudentAttendance = async (req, res) => {

  try {


    const {
      attendance,
      date
    } = req.body;



    if(
      !attendance ||
      !Array.isArray(attendance) ||
      attendance.length === 0
    ){

      return res.status(400).json({

        success:false,

        message:"Attendance data is required"

      });

    }



    // Get Teacher Profile
    const teacher =
    await Teacher.findOne({
      user:req.user._id
    });



    if(!teacher){

      return res.status(404).json({

        success:false,

        message:"Teacher profile not found"

      });

    }



    const savedAttendance = [];



    for(const item of attendance){


      const {
        studentId,
        status
      } = item;



      if(!studentId || !status){

        continue;

      }



      // Find Student
      const student =
      await Student.findById(studentId);



      if(!student){

        continue;

      }



      const selectedDate =
      date
      ?
      new Date(date)
      :
      new Date();



      const start =
      new Date(selectedDate);

      start.setHours(
        0,0,0,0
      );


      const end =
      new Date(selectedDate);

      end.setHours(
        23,59,59,999
      );




      // Duplicate Check
      const exists =
      await StudentAttendance.findOne({

        student:studentId,

        date:{
          $gte:start,
          $lte:end
        }

      });



      if(exists){

        continue;

      }




      const newAttendance =
      await StudentAttendance.create({

        student:studentId,

        teacher:teacher._id,

        course:student.course,

        department:student.department,

        semester:student.semester,

        section:student.section,

        date:selectedDate,

        status

      });



      savedAttendance.push(
        newAttendance
      );


    }




    res.status(201).json({

      success:true,

      message:"Attendance marked successfully",

      attendance:savedAttendance

    });



  }
  catch(error){


    console.log(
      "Attendance Error:",
      error
    );


    res.status(500).json({

      success:false,

      message:error.message

    });


  }

};





// ======================================
// Get Class Attendance
// ======================================
const getClassAttendance = async(req,res)=>{

try{


const attendance =
await StudentAttendance.find()

.populate({

path:"student",

populate:{
path:"user",
select:"name email"
}

})

.populate(
"teacher"
)

.sort({
date:-1
});



res.json({

success:true,

attendance

});



}
catch(error){

console.log(error);


res.status(500).json({

success:false,

message:"Server Error"

});


}

};






// ======================================
// Update Attendance
// ======================================
const updateStudentAttendance =
async(req,res)=>{

try{


const attendance =
await StudentAttendance.findById(
req.params.id
);



if(!attendance){

return res.status(404).json({

success:false,

message:"Attendance not found"

});

}



attendance.status =
req.body.status ||
attendance.status;



await attendance.save();



res.json({

success:true,

message:"Attendance updated successfully",

attendance

});


}
catch(error){

console.log(error);


res.status(500).json({

success:false,

message:"Server Error"

});


}

};






module.exports = {

markStudentAttendance,

getClassAttendance,

updateStudentAttendance

};