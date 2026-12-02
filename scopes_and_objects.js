let globalCount = 10;
console.log("Initial globalCount:", globalCount);

function demonstrateLocalScope() {
  let localCount = 6;
  console.log("Initial localCount:", localCount);

  return {
    getLocalCount() {
      console.log("getLocalCount:", localCount);
      return localCount;
    },
    incrementLocalCount() {
      localCount += 1;
      console.log("incrementLocalCount:", localCount);
    },
  };
}

const localScope = demonstrateLocalScope();

function modifyBothVariables() {
  globalCount += 1;
  console.log("Modified globalCount:", globalCount);
  localScope.incrementLocalCount();
}

function Student(name, age, major) {
  this.name = name;
  this.age = age;
  this.major = major;
}

const student1 = new Student("Avery", 20, "Computer Science");
const student2 = new Student("Jordan", 22, "Mathematics");
const student3 = new Student("Riley", 19, "Biology");
console.log("student1:", student1);
console.log("student2:", student2);
console.log("student3:", student3);

const school = {
  name: " College OF Cape Town",
  location: {
    city: "cape town",
    province: "Western Cape",
  },
  programs: {
    undergraduate: ["Computer Science", "Mathematics", "Biology"],
  },
};
console.log("school:", school);
console.log("School name:", school.name);
console.log("School location:", school.location);
console.log("School city:", school.location.city);
console.log("School province:", school.location.province);
console.log("Undergraduate programs:", school.programs.undergraduate);

modifyBothVariables();
console.log("Final globalCount:", globalCount);
localScope.getLocalCount();
