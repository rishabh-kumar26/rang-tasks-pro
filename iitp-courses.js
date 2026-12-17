/*
  IIT Patna course data for the "My College" page.

  HOW TO FILL IT
  - semesters -> "1" to "8".
  - "common": subjects every student of that semester takes.
  - Branch keys (CSE, EE, ME, CE, CHE, MNC, EP, or your own ids from `branches`): subjects only for that branch.
  - Each subject: { code: 'XX0000', name: 'Subject name', credits: 4, type: 'Core' }  (credits and type are optional)

  Always copy the lists from the official ACC portal (acc.iitp.ac.in) and re-check them every term.
  After editing this file, bump CACHE_NAME in sw.js (v3 -> v4) so installed apps pick up the change.
*/
window.IITP_COURSES = {
  updated: '',
  branches: [
    { id: 'CSE', name: 'Computer Science & Engineering' },
    { id: 'EE',  name: 'Electrical Engineering' },
    { id: 'ME',  name: 'Mechanical Engineering' },
    { id: 'CE',  name: 'Civil Engineering' },
    { id: 'CHE', name: 'Chemical Engineering' },
    { id: 'MNC', name: 'Mathematics & Computing' },
    { id: 'EP',  name: 'Engineering Physics' }
  ],
  semesters: {
    1: { common: [] },
    2: { common: [] },
    3: { common: [] },
    4: { common: [] },
    5: { common: [] },
    6: { common: [] },
    7: { common: [] },
    8: { common: [] }
  }
};
