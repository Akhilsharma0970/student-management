const Teacher = require("../models/Teacher");
const User = require("../models/User");
const Student = require("../models/Student");
const Attendance = require("../models/Attendance");
const bcrypt = require("bcryptjs");


// =====================================
// Teacher Dashboard
// =====================================
const getDashboard = async (req, res) => {

  try {

    const teacher = await Teacher.findOne({
      user: req.user._id,
    }).populate(
      "user",
      "name email role"
    );


    if (!teacher) {

      return res.status(404).json({
        success:false,
        message:"Teacher not found"
      });

    }



    const totalStudents = await Student.countDocuments({

      department: teacher.department,

      status:"Active"

    });



    const totalAttendance = await Attendance.countDocuments({

      teacher: teacher._id

    });



    res.status(200).json({

      success:true,

      teacher,

      dashboard:{

        totalStudents,

        totalAttendance

      }

    });



  } catch(error) {

    console.log(error);


    res.status(500).json({

      success:false,

      message:"Server Error"

    });

  }

};




// =====================================
// Get Teacher Profile
// =====================================
const getProfile = async(req,res)=>{

try{


const teacher = await Teacher.findOne({

user:req.user._id

})
.populate(
"user",
"name email role"
);



if(!teacher){

return res.status(404).json({

success:false,

message:"Teacher not found"

});

}



res.status(200).json({

success:true,

teacher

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





// =====================================
// Update Teacher Profile
// =====================================
const updateProfile = async(req,res)=>{


try{


const teacher = await Teacher.findOne({

user:req.user._id

});



if(!teacher){

return res.status(404).json({

success:false,

message:"Teacher not found"

});

}



teacher.phone =
req.body.phone || teacher.phone;


teacher.address =
req.body.address || teacher.address;


teacher.qualification =
req.body.qualification || teacher.qualification;



await teacher.save();



res.status(200).json({

success:true,

message:"Profile updated successfully",

teacher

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







// =====================================
// Change Password
// =====================================
const changePassword = async(req,res)=>{


try{


const {
currentPassword,
newPassword
}=req.body;



const user = await User.findById(
req.user._id
).select("+password");



if(!user){

return res.status(404).json({

success:false,

message:"User not found"

});

}



const match = await bcrypt.compare(

currentPassword,

user.password

);



if(!match){

return res.status(400).json({

success:false,

message:"Wrong current password"

});

}



user.password = newPassword;


await user.save();



res.status(200).json({

success:true,

message:"Password changed successfully"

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







// =====================================
// Assigned Students
// =====================================
const getAssignedStudents = async(req,res)=>{


try{


const teacher = await Teacher.findOne({

user:req.user._id

});



if(!teacher){

return res.status(404).json({

success:false,

message:"Teacher not found"

});

}




const students = await Student.find({

department:teacher.department,

status:"Active"

})
.populate(
"user",
"name email"
);



res.status(200).json({

success:true,

students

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








// =====================================
// Mark Attendance
// =====================================
const markAttendance = async(req,res)=>{


try{


const {

student,

date,

status

}=req.body;



const teacher = await Teacher.findOne({

user:req.user._id

});



if(!teacher){

return res.status(404).json({

success:false,

message:"Teacher not found"

});

}




const attendance = await Attendance.create({

student,

teacher:teacher._id,

date,

status

});




res.status(201).json({

success:true,

message:"Attendance marked successfully",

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






module.exports = {


getDashboard,

getProfile,

updateProfile,

changePassword,

getAssignedStudents,

markAttendance


};