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


// 1. Get all modules
async function getAllModules() {
    const [rows] = await pool.query(
        "SELECT * FROM modules"
    );

    return rows;
}

// 2. Get module by ID
async function getModuleById(moduleId) {
    const [rows] = await pool.query(
        "SELECT * FROM modules WHERE moduleId = ?",
        [moduleId]
    );

    return rows.length > 0 ? rows[0] : null;
}

// 3. Get modules by course
async function getModulesByCourse(courseId) {
    const [rows] = await pool.query(
        "SELECT * FROM modules WHERE courseId = ?",
        [courseId]
    );

    return rows;
}

// 4. Create module
async function createModule(courseId, moduleName, description, plannedHours) {
    const [result] = await pool.query(
        `INSERT INTO modules
        (courseId, moduleName, description, plannedHours)
        VALUES (?, ?, ?, ?)`,
        [courseId, moduleName, description, plannedHours]
    );

    return result.insertId;
}

// 5. Update module
async function updateModule(moduleId, moduleName, description, plannedHours) {
    const [result] = await pool.query(
        `UPDATE modules
        SET moduleName = ?, description = ?, plannedHours = ?
        WHERE moduleId = ?`,
        [moduleName, description, plannedHours, moduleId]
    );

    return result.affectedRows;
}

// 6. Update module status
async function updateModuleStatus(moduleId, status) {
    const [result] = await pool.query(
        "UPDATE modules SET status = ? WHERE moduleId = ?",
        [status, moduleId]
    );

    return result.affectedRows;
}

// 7. Delete module
async function deleteModule(moduleId) {
    const [result] = await pool.query(
        "DELETE FROM modules WHERE moduleId = ?",
        [moduleId]
    );
    return result.affectedRows;
}
createModule(1, "Algebra", "Introduction to Algebra", 20);

getAllModules().then(modules => {
    console.log("Modules:", modules);
});

module.exports = {
    getAllModules,
    getModuleById,
    getModulesByCourse,
    createModule,
    updateModule,
    updateModuleStatus,
    deleteModule
};
