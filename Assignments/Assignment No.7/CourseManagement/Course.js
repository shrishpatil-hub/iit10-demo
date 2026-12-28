const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, 'sql.env') });

console.log("DB USER:", process.env.DB_USER);
// Database Connection
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_APPDB,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    ssl: false,
    enableKeepAlive: true,
    allowPublicKeyRetrieval: true
});

// 1. Get all courses
async function getAllCourses() {
    const [rows] = await pool.query(
        "SELECT * FROM courses"
    );

    return rows;
}

// 2. Get course by ID
async function getCourseById(courseId) {
    const [rows] = await pool.query(
        "SELECT * FROM courses WHERE courseId = ?",
        [courseId]
    );

    return rows.length > 0 ? rows[0] : null;
}

// 3. Create course
async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
    const [result] = await pool.query(
        `INSERT INTO courses
        (courseName, description, startDate, endDate, totalPlannedHours)
        VALUES (?, ?, ?, ?, ?)`,
        [courseName, description, startDate, endDate, totalPlannedHours]
    );

    return result.insertId;
}

createCourse("Mathematics", "Basic mathematics course", "2023-01-01", "2023-06-01", 40)// 4. Update course
async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    const [result] = await pool.query(
        `UPDATE courses
        SET courseName = ?, description = ?, startDate = ?,
        endDate = ?, totalPlannedHours = ?
        WHERE courseId = ?`,
        [courseName, description, startDate, endDate, totalPlannedHours, courseId]
    );

    return result.affectedRows;
}

// 5. Update course status
async function updateCourseStatus(courseId, status) {
    const [result] = await pool.query(
        "UPDATE courses SET status = ? WHERE courseId = ?",
        [status, courseId]
    );

    return result.affectedRows;
}

// 6. Delete course
async function deleteCourse(courseId) {
    const [result] = await pool.query(
        "DELETE FROM courses WHERE courseId = ?",
        [courseId]
    );

    return result.affectedRows;
}

// 7. Get courses by status
async function getCoursesByStatus(status) {
    const [rows] = await pool.query(
        "SELECT * FROM courses WHERE status = ?",
        [status]
    );

    return rows;
}
getAllCourses().then(courses => {
    console.log("Courses:", courses);
});
module.exports = {
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    updateCourseStatus,
    deleteCourse,
    getCoursesByStatus
};
