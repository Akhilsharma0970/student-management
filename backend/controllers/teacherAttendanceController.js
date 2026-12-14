const TeacherAttendance = require("../models/TeacherAttendance");


// ======================================
// Mark Teacher Attendance (Admin)
// ======================================
const markTeacherAttendance = async (req, res) => {
  try {

    const {
      teacher,
      date,
      status
    } = req.body;


    if (!teacher || !status) {
      return res.status(400).json({
        success: false,
        message: "Teacher and status are required"
      });
    }


    // Check duplicate attendance
    const existingAttendance =
      await TeacherAttendance.findOne({
        teacher,
        date: date || new Date()
      });


    if (existingAttendance) {
      return res.status(400).json({
        success:false,
        message:"Teacher attendance already marked for this date"
      });
    }



    const attendance =
      await TeacherAttendance.create({

        teacher,

        date: date || Date.now(),

        status,

        markedBy: req.user._id

      });



    res.status(201).json({

      success:true,

      message:"Teacher attendance marked successfully",

      attendance

    });


  } catch(error) {

    console.log("Mark Teacher Attendance Error:", error);

    res.status(500).json({

      success:false,

      message:"Server Error"

    });

  }
};




// ======================================
// Get Teacher Attendance (Admin)
// ======================================
const getTeacherAttendance = async(req,res)=>{

try{


const attendance =
await TeacherAttendance.find()

.populate({
  path:"teacher",
  populate:{
    path:"user",
    select:"name email"
  }
})

.populate(
  "markedBy",
  "name email"
)

.sort({
  date:-1
});



res.status(200).json({

success:true,

attendance

});


}catch(error){

console.log(error);


res.status(500).json({

success:false,

message:"Server Error"

});


}

};





// ======================================
// Update Teacher Attendance
// ======================================
const updateTeacherAttendance =
async(req,res)=>{

try{


const attendance =
await TeacherAttendance.findById(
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



res.status(200).json({

success:true,

message:"Teacher attendance updated",

attendance

});


}catch(error){

console.log(error);


res.status(500).json({

success:false,

message:"Server Error"

});


}

};






// ======================================
// Delete Teacher Attendance
// ======================================
const deleteTeacherAttendance =
async(req,res)=>{

try{


const attendance =
await TeacherAttendance.findById(
req.params.id
);


if(!attendance){

return res.status(404).json({

success:false,

message:"Attendance not found"

});

}



await attendance.deleteOne();



res.status(200).json({

success:true,

message:"Teacher attendance deleted"

});


}catch(error){


console.log(error);


res.status(500).json({

success:false,

message:"Server Error"

});


}

};





module.exports = {

markTeacherAttendance,

getTeacherAttendance,

updateTeacherAttendance,

deleteTeacherAttendance

};