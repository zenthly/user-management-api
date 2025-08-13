CREATE DATABASE user_management;
USE user_management;
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  password VARCHAR(255),
  role VARCHAR(20) DEFAULT 'user',
  avatar VARCHAR(255),
  reset_code VARCHAR(10)
);
