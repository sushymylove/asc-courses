// Core (compulsory) courses for the "My profile" feature. Edit this file by hand; build.py never touches it.
//
// Format:  window.CORE = { "<department code>": { "<entry year>": ["CS 317", "CS 320", "HS 101@6"] } };
// - Department codes are the keys of CORE_DEPTS below.
// - The entry year is the year the student joined (2022 to 2025).
// - Write a course as it appears on the site, for example "CS 317" or "CS 6001".
// - Write "CS 3xx" to include every course with that prefix and hundreds digit that is offered this semester.
// - Add "@3" after a course (for example "CS 101@6") to pick slot 3 when the course is offered in more than one slot.
// - Courses that are not offered in Spring 2026-27 are skipped, and the page says which ones.
window.CORE_DEPTS = {
  AE: 'Aerospace Engineering', BS: 'Biosciences and Bioengineering', CE: 'Civil Engineering', CH: 'Chemistry',
  CL: 'Chemical Engineering', CM: 'Centre for Climate Studies', CS: 'Computer Science and Engineering',
  DH: 'Koita Centre for Digital Health', DS: 'Centre for Machine Intelligence and Data Science', EC: 'Economics',
  EE: 'Electrical Engineering', EN: 'Energy Science and Engineering', ENT: 'Desai Sethi School of Entrepreneurship',
  ES: 'Environmental Science and Engineering', ET: 'Centre for Educational Technology',
  GNR: 'Centre of Studies in Resources Engineering', GS: 'Earth Sciences', HS: 'Humanities and Social Sciences',
  ID: 'IDC School of Design', IE: 'Industrial Engineering and Operations Research', MA: 'Mathematics',
  ME: 'Mechanical Engineering', MG: 'Shailesh J. Mehta School of Management',
  MM: 'Metallurgical Engineering and Materials Science', PH: 'Physics', PS: 'Ashank Desai Centre for Policy Studies',
  SC: 'Centre for Systems and Control', TD: 'Centre for Technology Alternatives for Rural Areas',
};
window.CORE = {
  CS: { 2024: ['CS 306', 'CS 317', 'CS 320', 'CS 349'] },   // taken from your reference screenshot
};
