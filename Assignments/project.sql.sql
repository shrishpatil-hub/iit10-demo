CREATE DATABASE Course_Management_System;
USE Course_Management_System;

CREATE TABLE user (
    user_id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(15),
    designation VARCHAR(100),
    role ENUM('Admin', 'Manager', 'Employee') NOT NULL,
    status ENUM('Active', 'Inactive') DEFAULT 'Active'
);

CREATE TABLE course(
	course_id INT PRIMARY KEY,
    couresname VARCHAR(100) NOT NULL,
    Description TEXT,
    start_date DATE, end_date DATE,
    total_planned_hours DECIMAL(8,2),
    status ENUM('Active','Inactive')
    );

CREATE TABLE modules(
	module_id INT PRIMARY KEY,
    module_name VARCHAR(150),
    Description TEXT ,
    planned_hours DECIMAL(8,2),
    status ENUM('Active','Inactive'),
    course_id INT ,
    FOREIGN KEY (course_id) REFERENCES course(course_id)
);

CREATE TABLE schedules(
	schedule_id INT PRIMARY KEY,
    staff_id INT ,
    schedule_date DATE,
    start_time TIME ,
    end_time TIME ,
    session_type ENUM('Active', 'Inactive'),
    topic VARCHAR(225),
    status ENUM('Acitve','Inactive'),
    created_by INT,
    created_at TIMESTAMP,
    course_id INT,
    FOREIGN KEY(course_id) REFERENCES course(course_id)
);

CREATE TABLE teaching (
    log_id INT PRIMARY KEY,
    staff_id INT,
    topics_covered TEXT,
    actual_start_time TIME,
    actual_end_time TIME,
    hours_completed DECIMAL(5,2),
    remarks TEXT,
    status ENUM('Active','Inactive'),
    reviewed_by INT,
    rejection_reason TEXT,
    reviewed_at TIMESTAMP NULL,
    submitted_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    schedule_id INT,
	FOREIGN KEY (schedule_id) REFERENCES schedules(schedule_id)
);






    