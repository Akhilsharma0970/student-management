const Student = require("../models/Student");
const User = require("../models/User");
const StudentAttendance = require("../models/StudentAttendance");
const Marks = require("../models/Marks");
const bcrypt = require("bcryptjs");



// ==================================
// Student Dashboard
// ==================================
const getDashboard = async (req, res) => {

  try {


    const student = await Student.findOne({
      user: req.user._id
    })
    .populate("user", "name email role");



    if(!student){

      return res.status(404).json({

        success:false,

        message:"Student not found"

      });

    }



    const attendance = await StudentAttendance.find({

      student:student._id

    });



    const totalAttendance = attendance.length;



    const presentAttendance = attendance.filter(
      item => item.status === "Present"
    ).length;



    const attendancePercentage =
      totalAttendance > 0
      ?
      ((presentAttendance / totalAttendance) * 100).toFixed(2)
      :
      0;



    const marks = await Marks.find({

      student:student._id

    });



    let obtainedMarks = 0;

    let totalMarks = 0;



    marks.forEach((mark)=>{

      obtainedMarks += mark.obtainedMarks;

      totalMarks += mark.totalMarks;

    });



    res.status(200).json({

      success:true,

      student,

      dashboard:{

        attendancePercentage,

        totalAttendance,

        obtainedMarks,

        totalMarks,

        course:student.course,

        department:student.department,

        semester:student.semester,

        section:student.section

      }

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






// ==================================
// Get Student Profile
// ==================================
const getProfile = async(req,res)=>{


try{


const student = await Student.findOne({

user:req.user._id

})
.populate("user","-password");



if(!student){

return res.status(404).json({

success:false,

message:"Student not found"

});

}



res.json({

success:true,

student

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






// ==================================
// Update Student Profile
// ==================================
const updateProfile = async(req,res)=>{


try{


const student = await Student.findOne({

user:req.user._id

});



if(!student){

return res.status(404).json({

success:false,

message:"Student not found"

});

}



student.phone =
req.body.phone || student.phone;


student.address =
req.body.address || student.address;


student.guardianName =
req.body.guardianName || student.guardianName;


student.guardianPhone =
req.body.guardianPhone || student.guardianPhone;



await student.save();



res.json({

success:true,

message:"Profile updated successfully",

student

});


}
catch(error){


res.status(500).json({

success:false,

message:error.message

});


}


};







// ==================================
// Change Password
// ==================================
const changePassword = async(req,res)=>{


try{


const {
currentPassword,
newPassword
}=req.body;



const user =
await User.findById(req.user._id)
.select("+password");



if(!user){

return res.status(404).json({

success:false,

message:"User not found"

});

}



const match =
await bcrypt.compare(
currentPassword,
user.password
);



if(!match){

return res.status(400).json({

success:false,

message:"Current password is incorrect"

});

}



user.password = newPassword;


await user.save();



res.json({

success:true,

message:"Password changed successfully"

});


}
catch(error){

res.status(500).json({

success:false,

message:error.message

});


}


};








// ==================================
// Student Attendance
// ==================================
const getAttendance = async(req,res)=>{


try{


console.log(
"Logged User ID:",
req.user._id
);



const student =
await Student.findOne({

user:req.user._id

});



console.log(
"Student Found:",
student
);



if(!student){

return res.status(404).json({

success:false,

message:"Student not found"

});

}



console.log(
"Searching Attendance For:",
student._id
);



const attendance =
await StudentAttendance
.find({

student:student._id

})
.populate({

path:"teacher",

populate:{

path:"user",

select:"name"

}

})
.sort({

date:-1

});



console.log(
"Attendance Found:",
attendance
);



res.status(200).json({

success:true,

count:attendance.length,

attendance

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








// ==================================
// Student Marks
// ==================================
const getMarks = async(req,res)=>{


try{


const student =
await Student.findOne({

user:req.user._id

});



if(!student){

return res.status(404).json({

success:false,

message:"Student not found"

});

}



const marks =
await Marks.find({

student:student._id

})
.sort({

createdAt:-1

});



res.json({

success:true,

count:marks.length,

marks

});


}
catch(error){


res.status(500).json({

success:false,

message:error.message

});


}


};






module.exports = {


getDashboard,

getProfile,

updateProfile,

changePassword,

getAttendance,

getMarks


};