let globalCount = 0

function demonstrateLocalScope() {
  let localCount = 0

  return {
    getLocalCount() {
      return localCount;
    },
    incrementLocalCount() {
      localCount += 1;
    },
  };
}

const localScope = demonstrateLocalScope();

function modifyBothVariables() {
  globalCount += 1;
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

const school = {
  name: " College OF Cape Town",
  location: {
    city: "cape town",
    province: "Western Cape"
  },
  programs: {
    undergraduate: ["Computer Science", "Mathematics", "Biology"],
  },
};

modifyBothVariables();
