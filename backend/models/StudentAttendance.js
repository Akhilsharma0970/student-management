const mongoose = require("mongoose");


const studentAttendanceSchema = new mongoose.Schema(
{
  
  student: {

    type: mongoose.Schema.Types.ObjectId,

    ref: "Student",

    required: true,

  },


  teacher: {

    type: mongoose.Schema.Types.ObjectId,

    ref: "Teacher",

    required: true,

  },


  course: {

    type: String,

    required: true,

  },


  department: {

    type: String,

    required: true,

  },


  semester: {

    type: Number,

    required: true,

  },


  section: {

    type: String,

  },


  date: {

    type: Date,

    required: true,

    default: Date.now,

  },


  status: {

    type: String,

    enum: [

      "Present",

      "Absent",

      "Late",

      "Leave"

    ],

    default:"Present"

  }


},
{
 timestamps:true
}
);



module.exports =
mongoose.model(
  "StudentAttendance",
  studentAttendanceSchema
);