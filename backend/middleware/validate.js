const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^[6-9]\d{9}$/;
function validateOrder(body) {
  const errors = {};
  if (!body.name || body.name.trim().length < 2) errors.name = 'Please enter your full name';
  if (!body.email || !emailRe.test(body.email)) errors.email = 'Please enter a valid email address';
  if (!body.phone || !phoneRe.test(String(body.phone).replace(/\s/g, '').slice(-10))) errors.phone = 'Please enter a valid 10-digit Indian mobile number';
  if (!body.courseId && !body.courseSlug) errors.course = 'Please select a course';
  return errors;
}
module.exports = { validateOrder, emailRe, phoneRe };
