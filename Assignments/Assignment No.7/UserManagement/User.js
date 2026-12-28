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


async function getAllUsers() {
    const [rows] = await pool.query(
        "SELECT * FROM users"
    );
    return rows;
}

async function getUserById(userId) {
    const[rows] = await pool.query(
        "SELECT * FROM users WHERE userId = ?",
        [userId]
    );

    return rows.length > 0 ? rows[0] : null;
}

async function getUserByEmail(email) {
    const [rows] = await pool.query(
        "SELECT * FROM users WHERE email = ?",
        [email]
    );

    return rows.length > 0 ? rows[0] : null;
}

async function createUser(name, email, password, phone, designation, role) {
    const [result] = await pool.query(
        `INSERT INTO users
        (name, email, password, phone, designation, role)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [name, email, password, phone, designation, role]
    );

    return result.insertId;
}

// 5. Update user
async function updateUser(userId, name, phone, designation) {
    const [result] = await pool.query(
        `UPDATE users
        SET name = ?, phone = ?, designation = ?
        WHERE userId = ?`,
        [name, phone, designation, userId]
    );

    return result.affectedRows;
}

// 6. Update user status
async function updateUserStatus(userId, status) {
    const [result] = await pool.query(
        "UPDATE users SET status = ? WHERE userId = ?",
        [status, userId]
    );

    return result.affectedRows;
}

// 7. Delete user
async function deleteUser(userId) {
    const [result] = await pool.query(
        "DELETE FROM users WHERE userId = ?",
        [userId]
    );

    return result.affectedRows;
}


// Main Function
async function main() {
    try {
        const connection = await pool.getConnection();
        console.log("Database connected successfully!");
        connection.release();

        // Get all users
        let users = await getAllUsers();
        console.log("All Users:", users);

        // Get user by ID
        // let user = await getUserById(1);
        // console.log("User:", user);

        // Get user by Email
        let userEmail = await getUserByEmail("ali@gmail.com");
        console.log("User:", userEmail);

        // Create user
        // let newUser = await createUser(
        //     "Ali",
        //     "ali@gmail.com",
        //     "12345",
        //     "9876543210",
        //     "Developer",
        //     "Student"
        // );
        //  console.log("New User ID:", newUser);

        // Update user
        // let updated = await updateUser(
        //     1, "Ali", "9876543210", "Developer"
        // );
        // console.log("Affected Rows:", updated);

        // Update user status
        // let status = await updateUserStatus(1, "Inactive");
        // console.log("Affected Rows:", status);

        // Delete user
        // let deleted = await deleteUser(1);
        // console.log("Affected Rows:", deleted);

    }
    catch (error) {
        console.log("Error:", error.message);
    }
    finally {
        await pool.end();
    }
}

main();
