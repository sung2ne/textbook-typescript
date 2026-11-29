function formatUserName(user) {
  return `${user.firstName} ${user.lastName}`;
}

function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('ko-KR');
}

function formatPhoneNumber(phone) {
  return phone.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3');
}

module.exports = { formatUserName, formatDate, formatPhoneNumber };
