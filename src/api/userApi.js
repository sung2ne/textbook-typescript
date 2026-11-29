const { isValidUser } = require('../utils/validators');

async function fetchUser(id) {
  const response = await fetch(`https://api.example.com/users/${id}`);
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }
  return response.json();
}

async function createUser(userData) {
  if (!isValidUser(userData)) {
    throw new Error('Invalid user data');
  }
  const response = await fetch('https://api.example.com/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  return response.json();
}

module.exports = { fetchUser, createUser };
