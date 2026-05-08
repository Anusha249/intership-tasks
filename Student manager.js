
let students = [
    {
      name: "Anu",
      marks: {
        math: 80,
        science: 75,
        english: 85
      }
    },
    {
      name: "Bhanu",
      marks: {
        math: 90,
        science: 88,
        english: 92
      }
    },
    {
      name: "Chinnu",
      marks: {
        math: 70,
        science: 65,
        english: 72
      }
    }
  ];
  
  
  function calculateAverage(student) {
    let total =
      student.marks.math +
      student.marks.science +
      student.marks.english;
  
    let average = total / 3;
    return average;
  }
  
 
  students.forEach((student) => {
    let avg = calculateAverage(student);
  
    console.log("Student Name: " + student.name);
    console.log("Math: " + student.marks.math);
    console.log("Science: " + student.marks.science);
    console.log("English: " + student.marks.english);
    console.log("Average Marks: " + avg);
    console.log("----------------------");
  });

