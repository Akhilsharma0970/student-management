const Marks = require("../models/Marks");
const Student = require("../models/Student");
const Teacher = require("../models/Teacher");


// ======================================
// Upload Marks (Teacher)
// ======================================
const uploadMarks = async (req, res) => {

  try {

    const {
      student,
      course,
      examType,
      obtainedMarks,
      totalMarks,
      remarks
    } = req.body;



    if (
      !student ||
      !course ||
      !examType ||
      obtainedMarks == null ||
      totalMarks == null
    ) {

      return res.status(400).json({

        success:false,
        message:"All required fields are mandatory"

      });

    }



    if(Number(obtainedMarks) > Number(totalMarks)){

      return res.status(400).json({

        success:false,
        message:"Obtained marks cannot be greater than total marks"

      });

    }



    const teacher = await Teacher.findOne({

      user:req.user._id

    });



    if(!teacher){

      return res.status(404).json({

        success:false,
        message:"Teacher profile not found"

      });

    }




    const studentExists = await Student.findById(student);



    if(!studentExists){

      return res.status(404).json({

        success:false,
        message:"Student not found"

      });

    }




    // Check teacher department
    if(
      studentExists.department !== teacher.department
    ){

      return res.status(403).json({

        success:false,
        message:"You cannot upload marks for this student"

      });

    }




    const marks = await Marks.create({

      student,

      teacher:teacher._id,

      course,

      examType,

      obtainedMarks:Number(obtainedMarks),

      totalMarks:Number(totalMarks),

      remarks:remarks || ""

    });





    res.status(201).json({

      success:true,

      message:"Marks uploaded successfully",

      marks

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
// Admin - Get All Marks
// ======================================
const getAllMarks = async(req,res)=>{

try{


const marks = await Marks.find()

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

createdAt:-1

});





res.status(200).json({

success:true,

marks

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
// Teacher - Get Class Marks
// ======================================
const getClassMarks = async(req,res)=>{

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




const marks = await Marks.find({

teacher:teacher._id

})

.populate({

path:"student",

populate:{

path:"user",

select:"name email"

}

})

.sort({

createdAt:-1

});





res.status(200).json({

success:true,

marks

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
// Student - Get Own Marks
// ======================================
const getStudentMarks = async(req,res)=>{

try{


const student = await Student.findOne({

user:req.user._id

});



if(!student){

return res.status(404).json({

success:false,

message:"Student profile not found"

});

}




const marks = await Marks.find({

student:student._id

})

.populate({

path:"teacher",

populate:{

path:"user",

select:"name email"

}

})

.sort({

createdAt:-1

});





res.status(200).json({

success:true,

marks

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
// Update Marks
// ======================================
const updateMarks = async(req,res)=>{

try{


const teacher = await Teacher.findOne({

user:req.user._id

});



const marks = await Marks.findOne({

_id:req.params.id,

teacher:teacher._id

});



if(!marks){

return res.status(404).json({

success:false,

message:"Marks not found"

});

}




marks.course =
req.body.course || marks.course;



marks.examType =
req.body.examType || marks.examType;



marks.obtainedMarks =
req.body.obtainedMarks ?? marks.obtainedMarks;



marks.totalMarks =
req.body.totalMarks ?? marks.totalMarks;



marks.remarks =
req.body.remarks ?? marks.remarks;





if(
marks.obtainedMarks > marks.totalMarks
){

return res.status(400).json({

success:false,

message:"Obtained marks cannot be greater than total marks"

});

}




await marks.save();




res.status(200).json({

success:true,

message:"Marks updated successfully",

marks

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
// Delete Marks
// ======================================
const deleteMarks = async(req,res)=>{

try{


const teacher = await Teacher.findOne({

user:req.user._id

});



const marks = await Marks.findOne({

_id:req.params.id,

teacher:teacher._id

});



if(!marks){

return res.status(404).json({

success:false,

message:"Marks not found"

});

}



await Marks.findByIdAndDelete(req.params.id);




res.status(200).json({

success:true,

message:"Marks deleted successfully"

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

uploadMarks,

getAllMarks,

getClassMarks,

getStudentMarks,

updateMarks,

deleteMarks

};