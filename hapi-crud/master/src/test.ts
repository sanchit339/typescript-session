import {
  deleteUserById,
  getAllUsers,
  getByUserId,
  insertUser,
  updateUser,
} from "./crud-api/services/crud-services";
import { createTable } from "../model/db/createTable";
import { checkTable } from "../model/connections/checkConnection";

// checkTable('students').then((data) => {
//     const info = data.rows[0].table_name;
//     console.log(info);
// })

createTable()
  .then((queryResult) => {
    console.log(`Query result : ${queryResult}`);
  })
  .catch((error) => {
    console.log("Error : ", error);
  });

// insertUser( "sanchit", "sa@r.com")
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((error) => {
//     console.log("Error : ", error);
//   });

// insertUser( "sanchit", "sa@r.com")
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((error) => {
//     console.log("Error : ", error);
//   });

// insertUser("sanchit", "sa@r.com")
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((error) => {
//     console.log("Error : ", error);
//   });

// insertUser("sanchit", "sa@r.com")
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((error) => {
//     console.log("Error : ", error);
//   });

// getAllUsers()
//   .then((queryResult) => {
//     // let ans = JSON.stringify(queryResult , null , 2);
//     // console.log(`Query result : ${ans}`);
//     if (queryResult.rows.length > 0) {
//       for (let i = 0; i < queryResult.rows.length; i++) {
//         const user = queryResult.rows[i];
//         console.log(`User ${i + 1}:`);
//         console.log(`  ID: ${user.id}`);
//         console.log(`  Name: ${user.name}`);
//         console.log(`  Email: ${user.email}`);
//         console.log(); // Empty line for separation
//       }
//     }
//   })
//   .catch((error) => {
//     console.log(`Error : ${error}`);
//   });

// getByUserId(8)
//   .then((queryResult) => {
//     console.log(`Query result : ${queryResult}`);
//   })
//   .catch((error) => {
//     console.log(`Error : ${error}`);
//   });

// getByUserId(9)
//   .then((queryResult) => {
//     console.log(`Query result : ${queryResult}`);
//   })
//   .catch((error) => {
//     console.log(`Error : ${error}`);
//   });

// deleteUser(1)
//   .then((queryResult) => {
//     console.log(`Query result : ${queryResult}`);
//   })
//   .catch((error) => {
//     console.log(`Error : ${error}`);
//   });

// updateUser(2, "sanchit@raykor")
//   .then((queryResult) => {
//     console.log(`Query result : ${queryResult}`);
//   })
//   .catch((error) => {
//     console.log(`Error : ${error}`);
//   });

//   getByUserId(2)
//   .then((queryResult) => {
//     if (queryResult.rows.length > 0) {
//         for (let i = 0; i < queryResult.rows.length; i++) {
//           const user = queryResult.rows[i];
//         //   console.log(`User ${i + 1}:`);
//           console.log(`  ID: ${user.id}`);
//           console.log(`  Name: ${user.name}`);
//           console.log(`  Email: ${user.email}`);
//           console.log(); // Empty line for separation
//         }
//       }
//   })
//   .catch((error) => {
//     console.log(`Error : ${error}`);
//   });
