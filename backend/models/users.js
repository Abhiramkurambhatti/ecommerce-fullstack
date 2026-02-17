// Mock users data (in-memory, replace with DB later)
const users = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    password: '$2a$10$hashedpassword', // bcrypt hash for 'password123'
    role: 'user',
    verified: true,
  },
  {
    id: 2,
    name: 'Admin User',
    email: 'admin@example.com',
    password: '$2a$10$hashedpassword', // bcrypt hash for 'admin123'
    role: 'admin',
    verified: true,
  },
];

module.exports = users;