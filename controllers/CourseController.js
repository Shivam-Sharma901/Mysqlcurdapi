const db = require('../db/connectDb')

class CourseController {

    // get all courses
    static getAllCourses = async (req, res) =>{
        try {
            const [rows] = await db.query("SELECT * FROM courses");
            res.status(200).json(rows);
        } catch (error) {
            console.log("error", error);
            res.status(500).json({message: "Failed to fetch courses"});
        }
    };

    // create a new course
    static addCourse = async (req, res) => {
        try {
            const { name, price } = req.body;
            if (!name || !price) {
                return res.status(400).json({ message: "Name and Price are required" });
            }
            const sql = "INSERT INTO courses (name, price) VALUES (?, ?)";
            await db.query(sql, [name, price]);
            res.status(201).json({ message: "Course added successfully" });
        } catch (error) {
            console.log("Error:", error);
            res.status(500).json({ message: "Failed to add course" });
        }
    };

    // update course
       static updateCourse = async (req, res) => {
        try {
            const { id } = req.params;
            const { name, price } = req.body;
            if (!name || !price) {
                return res.status(400).json({ message: "Name and Price are required" });
            }

            const sql = "UPDATE courses SET name = ?, price = ? WHERE id = ?";
            const [result] = await db.query(sql, [name, price, id ]);

            if (result.affectedRows === 0) {
                return res.status(404).json({ message: "Course not found" });
            }
            res.status(200).json({ message: "Course updated successfully" });
        } catch (error) {
            console.error("Error:", error);
            res.status(500).json({ message: "Failed to update course" });
        }
    };

     // ✅ Delete course
    static deleteCourse = async (req, res) => {
        try {
            const { id } = req.params;
            const sql = "DELETE FROM courses WHERE id=?";
            const [result] = await db.query(sql, [id]);

            if (result.affectedRows === 0) {
                return res.status(404).json({ message: "Course not found" });
            }

            res.json({ message: "Course deleted successfully" });
        } catch (error) {
            console.error("Error:", error);
            res.status(500).json({ message: "Failed to delete course" });
        }
    };

}

module.exports = CourseController