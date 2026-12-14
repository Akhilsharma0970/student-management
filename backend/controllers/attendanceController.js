const StudentAttendance = require("../models/StudentAttendance");
const Student = require("../models/Student");
const Teacher = require("../models/Teacher");


// ======================================
// Mark Student Attendance (Teacher)
// ======================================
const markStudentAttendance = async (req, res) => {

  try {


    console.log(
      "Attendance Body:",
      req.body
    );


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



    // Find teacher profile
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



    const savedAttendance=[];



    for(const item of attendance){


      console.log(
        "Processing:",
        item
      );



      const {
        studentId,
        status
      } = item;



      if(
        !studentId ||
        !status
      ){

        console.log(
          "Invalid attendance item"
        );

        continue;

      }




      const student =
      await Student.findById(studentId);




      if(!student){


        console.log(
          "Student not found:",
          studentId
        );


        continue;

      }





      const attendanceDate =
      date
      ?
      new Date(date)
      :
      new Date();




      const start =
      new Date(attendanceDate);


      start.setHours(
        0,
        0,
        0,
        0
      );




      const end =
      new Date(attendanceDate);


      end.setHours(
        23,
        59,
        59,
        999
      );





      // Check duplicate

      const already =
      await StudentAttendance.findOne({

        student:student._id,

        date:{
          $gte:start,
          $lte:end
        }

      });




      if(already){


        console.log(
          "Already marked:",
          studentId
        );


        continue;

      }






      const attendanceRecord =
      await StudentAttendance.create({

        student:student._id,


        teacher:teacher._id,


        course:student.course,


        department:student.department,


        semester:student.semester,


        section:
        student.section || "",


        date:attendanceDate,


        status:status


      });




      console.log(
        "Saved:",
        attendanceRecord._id
      );



      savedAttendance.push(
        attendanceRecord
      );



    }





    return res.status(201).json({

      success:true,

      message:
      "Attendance marked successfully",

      attendance:savedAttendance

    });



  }
  catch(error){


    console.log(
      "Attendance Error:",
      error
    );


    return res.status(500).json({

      success:false,

      message:error.message

    });


  }

};








// ======================================
// Student Get Own Attendance
// ======================================
const getStudentAttendance = async(req,res)=>{


try{


const student =
await Student.findOne({

user:req.user._id

});



if(!student){


return res.status(404).json({

success:false,

message:"Student profile not found"

});


}




const attendance =
await StudentAttendance.find({

student:student._id

})


.populate({

path:"teacher"

})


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

message:error.message

});


}


};









// ======================================
// Teacher/Admin Get All Attendance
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


.populate({

path:"teacher",

populate:{

path:"user",

select:"name email"

}

})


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

message:error.message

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

message:
"Attendance updated successfully",

attendance

});



}
catch(error){


console.log(error);


res.status(500).json({

success:false,

message:error.message

});


}


};









// ======================================
// Delete Attendance
// ======================================
const deleteStudentAttendance =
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



await attendance.deleteOne();



res.json({

success:true,

message:
"Attendance deleted successfully"

});


}
catch(error){


console.log(error);


res.status(500).json({

success:false,

message:error.message

});


}


};








module.exports={


markStudentAttendance,

getStudentAttendance,

getClassAttendance,

updateStudentAttendance,

deleteStudentAttendance


};