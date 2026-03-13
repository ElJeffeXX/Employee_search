// Employee dataset
const employees = [
  {
    id: 101,
    name: "Sarah Johnson",
    department: "Engineering",
    position: "Senior Developer",
    primarySkill: "JavaScript",
    salary: 95000,
    yearsofExperience: 6,
    isRemote: true,
    email: "sarah.johnson@company.com"
  },
  {
    id: 102,
    name: "Michael Chen",
    department: "Engineering",
    position: "Junior Developer",
    primarySkill: "Python",
    salary: 65000,
    yearsofExperience: 2,
    isRemote: false,
    email: "michael.chen@company.com"
  },
  {
    id: 103,
    name: "Emily Rodriguez",
    department: "Marketing",
    position: "Marketing Manager",
    primarySkill: "SEO",
    salary: 78000,
    yearsofExperience: 5,
    isRemote: true,
    email: "emily.rodriguez@company.com"
  },
  {
    id: 104,
    name: "David Kim",
    department: "Engineering",
    position: "DevOps Engineer",
    primarySkill: "Docker",
    salary: 92000,
    yearsofExperience: 7,
    isRemote: true,
    email: "david.kim@company.com"
  },
  {
    id: 105,
    name: "Lisa Anderson",
    department: "Sales",
    position: "Sales Representative",
    primarySkill: "Negotiation",
    salary: 72000,
    yearsofExperience: 4,
    isRemote: false,
    email: "lisa.anderson@company.com"
  },
  {
    id: 106,
    name: "James Wilson",
    department: "Engineering",
    position: "Senior Developer",
    primarySkill: "Java",
    salary: 98000,
    yearsofExperience: 8,
    isRemote: true,
    email: "james.wilson@company.com"
  },
  {
    id: 107,
    name: "Rachel Green",
    department: "Engineering",
    position: "Frontend Developer",
    primarySkill: "JavaScript",
    salary: 88000,
    yearsofExperience: 5,
    isRemote: true,
    email: "rachel.green@company.com"
  }
];

const newHires = [
  {
    id: 108,
    name: "Anna Taylor",
    department: "HR",
    position: "HR Specialist",
    primarySkill: "Recruitment",
    salary: 68000,
    yearsofExperience: 3,
    isRemote: false,
    email: "anna.taylor@company.com"
  },
  {
    id: 109,
    name: "Tom Brooks",
    department: "Engineering",
    position: "Backend Developer",
    primarySkill: "Node.js",
    salary: 85000,
    yearsofExperience: 4,
    isRemote: true,
    email: "tom.brooks@company.com"
  }
];

// Q1: includes()
const departments = employees.map(emp => emp.department);
const hasMarketing = departments.includes("Marketing");
console.log("Q1:", departments, "Has Marketing:", hasMarketing);

// Q2: indexOf()
const names = employees.map(emp => emp.name);
const davidKimIndex = names.indexOf("David Kim");
console.log("Q2:", names, "David Kim Index:", davidKimIndex);

// Q3: find()
const firstMarketing = employees.find(emp => emp.department === "Marketing");
console.log("Q3:", firstMarketing);

// Q4: findIndex()
const index104 = employees.findIndex(emp => emp.id === 104);
console.log("Q4: Index of id 104:", index104);

// Q5: some()
const hasExperienced = employees.some(emp => emp.yearsofExperience > 7);
console.log("Q5: At least one >7 years experience:", hasExperienced);

// Q6: every()
const engineeringEmployees = employees.filter(emp => emp.department === "Engineering");
const allRemote = engineeringEmployees.every(emp => emp.isRemote);
console.log("Q6: Engineering Employees:", engineeringEmployees, "All Remote:", allRemote);

// Q7: filter()
const remoteHighEarners = employees.filter(emp => emp.isRemote && emp.salary > 80000);
console.log("Q7: Remote & >$80k:", remoteHighEarners);

// Q8: map()
const nameEmailArr = employees.map(emp => ({ name: emp.name, email: emp.email }));
console.log("Q8:", nameEmailArr);

// Q9: join()
const uniqueDepartments = [...new Set(employees.map(emp => emp.department))];
const deptString = uniqueDepartments.join(", ");
console.log("Q9: Unique Departments:", uniqueDepartments, "Joined:", deptString);

// Q10: concat()
const allEmployees = employees.concat(newHires);
console.log("Q10: Combined Employees:", allEmployees);

// Bonus 11: Multi-method Challenge 1
const jsDevsNames = employees.filter(emp => emp.primarySkill === "JavaScript").map(emp => emp.name).join(", ");
console.log("Bonus 11: JS Devs Names:", jsDevsNames);

// Bonus 12: Multi-method Challenge 2
const remoteEmployees = employees.filter(emp => emp.isRemote);
const allRemoteExperienced = remoteEmployees.every(emp => emp.yearsofExperience >= 4);
console.log("Bonus 12: All remote >=4 years:", allRemoteExperienced);

// Bonus 13: Multi-method Challenge 3
const uniqueSkills = [...new Set(employees.map(emp => emp.primarySkill))];
console.log("Bonus 13: Unique Skills:", uniqueSkills);

// Bonus 14: Multi-method Challenge 4
let engineeringSalaryTotal = 0;
for (let emp of engineeringEmployees) {
  engineeringSalaryTotal += emp.salary;
}
console.log("Bonus 14: Engineering Salary Total:", engineeringSalaryTotal);