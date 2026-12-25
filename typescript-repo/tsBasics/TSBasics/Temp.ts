// interface courseDetails {
//     course_name: string;
//     grade: string;
//   }
  
//   interface Student {
//     name: string;
//     age?: number;
//     address?: string;
//     courses: courseDetails[];
//   }
  
//   interface Students {
//     students: Student[];
//   }
  
//   const Data: Students = {
//     students: [
//       {
//         name: "Alice",
//         age: 20,
//         courses: [
//           { course_name: "Math", grade: "A" },
//           { course_name: "Physics", grade: "B+" },
//         ],
//       },
//       {
//         name: "Bob",
//         age: 22,
//         courses: [
//           { course_name: "Chemistry", grade: "A-" },
//         ],
//       },
//     ],
//   };
  
//   const Data2: Students = {
//     students: [
//       {
//         name: "Alice",
//         address: "123 Main St",
//         courses: [
//           { course_name: "English", grade: "A" },
//         ],
//       },
//       {
//         name: "Charlie",
//         age: 21,
//         courses: [
//           { course_name: "History", grade: "B" },
//         ],
//       },
//     ],
//   };
  
//   // Function to merge two arrays of students while handling duplicates
//   const mergeStudents = (students1: Student[], students2: Student[]): Student[] => {
//     const mergedStudents: Student[] = [];
  
//     // Map to store merged student data
//     const studentMap = new Map<string, Student>();
  
//     // Function to merge courses and handle grades
//     const mergeCourses = (courses1: courseDetails[], courses2: courseDetails[]): courseDetails[] => {
//       const mergedCourses: courseDetails[] = [];
  
//       // Map to store combined grades for each course
//       const gradeMap = new Map<string, string>();
  
//       // Function to add or combine grades for a course
//       const addGrade = (course: courseDetails) => {
//         const existingGrade = gradeMap.get(course.course_name);
//         if (existingGrade) {
//           // Combine grades, e.g., A + B+ = A (since A is higher)
//           const combinedGrade = existingGrade > course.grade ? existingGrade : course.grade;
//           gradeMap.set(course.course_name, combinedGrade);
//         } else {
//           gradeMap.set(course.course_name, course.grade);
//         }
//       };
  
//       // Add courses from first dataset
//       for (const course of courses1) {
//         addGrade(course);
//       }
  
//       // Add courses from second dataset
//       for (const course of courses2) {
//         addGrade(course);
//       }
  
//       // Convert gradeMap back to array format
//       for (const [course_name, grade] of gradeMap) {
//         mergedCourses.push({ course_name, grade });
//       }
  
//       return mergedCourses;
//     };
  
//     // Process Data1 students
//     for (const student of students1) {
//       if (!studentMap.has(student.name)) {
//         studentMap.set(student.name, { ...student });
//       } else {
//         // Merge courses if student already exists
//         const existingStudent = studentMap.get(student.name)!;
//         existingStudent.courses = mergeCourses(existingStudent.courses, student.courses);
//         if (student.age) existingStudent.age = student.age; // Update age if provided in Data1
//       }
//     }
  
//     // Process Data2 students
//     for (const student of students2) {
//       if (!studentMap.has(student.name)) {
//         studentMap.set(student.name, { ...student });
//       } else {
//         // Merge courses if student already exists
//         const existingStudent = studentMap.get(student.name)!;
//         existingStudent.courses = mergeCourses(existingStudent.courses, student.courses);
//         if (student.age) existingStudent.age = student.age; // Update age if provided in Data2
//         if (student.address) existingStudent.address = student.address; // Update address if provided in Data2
//       }
//     }
  
//     // Convert studentMap back to array format
//     studentMap.forEach((student) => {
//       mergedStudents.push(student);
//     });
  
//     return mergedStudents;
//   };
  
//   // Merge Data and Data2
//   const mergedStudents = mergeStudents(Data.students, Data2.students);
  
//   // Resulting object as per the required structure
//   const mergedData: Students = {
//     students: mergedStudents,
//   };
  
//   console.log(JSON.stringify(mergedData, null, 2));

/*

// Function to merge two arrays of students using lodash
const mergeStudents = (students1: Student[], students2: Student[]): Student[] => {
  // Merge students from both arrays based on name
  const mergedStudents = _.unionBy(students1, students2, 'name');

  // Function to merge courses and handle grades
  const mergeCourses = (courses1: courseDetails[], courses2: courseDetails[]): courseDetails[] => {
    const mergedCourses = _.uniqBy([...courses1, ...courses2], 'course_name');
    const combinedCourses = _.map(mergedCourses, (course) => ({
      ...course,
      grade: _.max([_.get(_.find(courses1, { 'course_name': course.course_name }), 'grade'),
                     _.get(_.find(courses2, { 'course_name': course.course_name }), 'grade')])
    }));
    return combinedCourses;
  };

  // Update merged students with merged courses
  mergedStudents.forEach((student) => {
    const student1 = _.find(students1, { 'name': student.name });
    const student2 = _.find(students2, { 'name': student.name });
    
    if (student1) {
      student.age = student1.age;
    }
    
    if (student2) {
      student.address = student2.address;
    }

    student.courses = mergeCourses(student1?.courses || [], student2?.courses || []);
  });

  return mergedStudents;
};

// Merge Data and Data2 using lodash
const mergedStudents = mergeStudents(Data.students, Data2.students);

// Resulting object as per the required structure
const mergedData: Students = {
  students: mergedStudents,
};

console.log(JSON.stringify(mergedData, null, 2));
*/