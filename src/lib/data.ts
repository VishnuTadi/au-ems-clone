// Demo data for the portal clone. Single seeded student.
export const DEMO_USER = {
  username: "324207360007",
  // demo-only password; captcha is a simple math question
  password: "student123",
};

export const student = {
  regNo: "324207360007",
  hallTicket: "112110175",
  name: "BOGI LOKESH",
  fatherName: "BOGI RAMANA",
  motherName: "—",
  sex: "MALE",
  dob: "22-12-2004",
  category: "OC",
  course: "M.A POLITICAL SCIENCE",
  programme: "211 - 2 YEAR M.A PROGRAMME",
  college: "A.CENTRE FOR DISTANCE AND ONLINE EDUCATION (AU CDOE / AU ONLINE)",
  rank: "139",
  religion: "HINDU",
  address: "DL-16, Road no.3, Panorama Hills, Visakhapatnam, 530045.",
  mobile: "98XXXXXXXX",
  email: "lokesh.bogi@example.com",
  foreignCandidate: "No",
  mark1: "A MOLE ON THE RIGHT CHEEK",
  mark2: "A MOLE ON THE LEFT SIDE OF THE CHIN",
  photo: "/students/112110175.webp",
  signature: "/students/112110175-sign.png",
};

export const feeParticulars = [
  { label: "Tuition Fee", value: "19700.00" },
  { label: "Special Fee", value: "1760.00" },
  { label: "Admission Fee", value: "500.00" },
  { label: "Caution Fee", value: "200.00" },
  { label: "Examination Fee", value: "1600.00" },
  { label: "Student Health Care Fee", value: "100.00" },
  { label: "Sliding Fee", value: "0.00" },
  { label: "Total Course Fee", value: "23860.00", bold: true },
];

export const feePaid = [
  { txn: "GF98043", date: "27/07/2024", fee: "23860.00" },
  { txn: "GF98121", date: "27/07/2024", fee: "23860.00" },
  { txn: "GF98248", date: "28/07/2024", fee: "300.00" },
];

export const resultsList = [
  "B.TECH,BTECH+MTECH INTEGRATED DUAL DEGREE AND PRIME(MARINE ENGG.) FIRST YEAR II SEMESTER EXAMINATION HELD IN OCTOBER 2020.",
  "B.TECH+M.TECH THIRD SEMESTER(2-1) REGULAR EXAMINATION HELD IN JULY 2021",
  "B.TECH+M.TECH FOURTH SEMESTER(2-2) REGULAR EXAMINATION HELD IN SEPTEMBER 2021",
  "B.TECH/B.TECH+M.TECH/MARINE ENGG(PRIME) FIFTH SEMESTER(3-1) REGULAR AND SUPPLIMENTARY EXAMINATIONS HELD IN JANUARY 2022",
  "M.TECH THIRD SEMESTER(2-1) REGULAR AND SUPPLEMENTARY EXAMINATIONS HELD IN JANUARY 2025",
];

export const sampleMemo = {
  title:
    "M.TECH THIRD SEMESTER(2-1) REGULAR AND SUPPLEMENTARY EXAMINATIONS HELD IN JANUARY 2025",
  semester: "THIRD SEMESTER",
  subjects: [
    { name: "MANAGEMENT INFORMATION SYSTEMS", grade: "O", points: "10" },
    { name: "MATERIALS MANAGEMENT", grade: "B+", points: "7" },
    { name: "INTERNAL ASSESSMENT OF PROJECT", grade: "A+", points: "9" },
    { name: "RESEARCH METHODOLOGY AND IPR", grade: "B", points: "" },
  ],
  remarks: "PASSED IN THIRD SEMESTER",
  sgpa: "8.81",
  cgpa: "8.03",
  revalFee: "750/-",
  revalLastDate: "2025-05-05",
};
