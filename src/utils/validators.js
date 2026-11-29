function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidAge(age) {
  return typeof age === 'number' && age >= 0 && age <= 150;
}

function isValidUser(user) {
  return user && user.firstName && user.lastName && isValidEmail(user.email);
}

module.exports = { isValidEmail, isValidAge, isValidUser };
