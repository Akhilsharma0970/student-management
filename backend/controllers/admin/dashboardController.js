const Student = require("../../models/Student");
const Teacher = require("../../models/Teacher");
const StudentAttendance = require("../../models/StudentAttendance");
const Marks = require("../../models/Marks");



// ================================
// Admin Dashboard
// ================================

const getDashboard = async (req, res) => {

    try {


        const totalStudents =
        await Student.countDocuments();



        const totalTeachers =
        await Teacher.countDocuments();



        // Count teacher marked attendance
        const totalAttendance =
        await StudentAttendance.countDocuments();



        const totalMarks =
        await Marks.countDocuments();





        res.status(200).json({

            success:true,

            dashboard:{

                totalStudents,

                totalTeachers,

                totalAttendance,

                totalMarks

            }

        });



    }
    catch(error){


        console.log(
            "Dashboard Error:",
            error
        );


        res.status(500).json({

            success:false,

            message:"Dashboard loading failed"

        });


    }

};



module.exports = {
    getDashboard
};