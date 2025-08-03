//C:\Users\admin\Desktop\BESANT\PROJECTS\React-student\studentdata\src\StudentTable.js

import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export function StudentTable() {
  const [students, setStudents] = useState([]); // ✅ FIXED: Initialize as empty array instead of empty string
  const navigate = useNavigate();

  const DisplayDetails = (id) => {
    // ✅ FIXED: Corrected spelling from "DispayDetails"
    navigate("/student/view/" + id);
  };

  const EditDetails = (id) => {
    navigate("/student/edit/" + id);
  };

  const RemoveDetails = (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      fetch("http://localhost:8000/students/" + id, {
        method: "DELETE",
      })
        .then((res) => {
          alert("Removed Student Data successfully");
          window.location.reload(); // ✅ FIXED: Typo 'reoad' corrected to 'reload'
        })
        .catch((err) => console.log(err.message));
    }
  };

  useEffect(() => {
    fetch("http://localhost:8000/students")
      .then((res) => res.json())
      .then((data) => {
        setStudents(data);
      })
      .catch((err) => console.log(err.message));
  }, []);

  return (
    <div className="container">
      <h2>Student Records</h2>
      <div className="table-container">
        <Link to="/student/create" className="btn btn-add">
          Add new Student
        </Link>
        <table>
          <thead>
            <tr>
              <th>Sl No</th>
              <th>Name</th>
              <th>Place</th> {/* ✅ FIXED: Consistent capitalization */}
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.length > 0 ? ( // ✅ FIXED: Added safety check
              students.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.place}</td>
                  <td>{item.phone}</td>
                  <td>
                    <button
                      onClick={() => DisplayDetails(item.id)} // ✅ FIXED spelling
                      className="btn btn-info"
                    >
                      View
                    </button>
                    <button
                      onClick={() => EditDetails(item.id)}
                      className="btn btn-primary"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => RemoveDetails(item.id)}
                      className="btn btn-danger"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: "center" }}>
                  No student records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/**
 * The `StudentTable` component displays a table of registered students with options to view, edit, and
 * delete student details.
 * @returns The `StudentTable` component is being returned. It displays a table of course registered
 * students with their details such as name, mobile, email, course, mode, and actions (View, Edit,
 * Delete). The component fetches student data from a local server, allows adding new students, viewing
 * student details, editing student details, and deleting students.
 */

// //----------------------
// import { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// export function StudentTable() {
//   const [students, setStudents] = useState([]);
//   const navigate = useNavigate();

//   const DisplayDetails = (id) => {
//     navigate("/student/view/" + id);
//   };

//   const EditDetails = (id) => {
//     navigate("/student/edit/" + id);
//   };

//   const RemoveDetails = (id) => {
//     if (window.confirm("Are you sure you want to delete?")) {
//       fetch("http://localhost:8000/students/" + id, {
//         method: "DELETE",
//       })
//         .then(() => {
//           alert("Student deleted successfully");
//           window.location.reload();
//         })
//         .catch((err) => console.log(err.message));
//     }
//   };

//   useEffect(() => {
//     fetch("http://localhost:8000/students")
//       .then((res) => res.json())
//       .then((data) => setStudents(data))
//       .catch((err) => console.log(err.message));
//   }, []);

//   return (
//     <div className="container">
//       <h2>Course Registered Students</h2>
//       <Link to="/student/create" className="btn btn-add">
//         Add New Student
//       </Link>
//       <table>
//         <thead>
//           <tr>
//             <th>Sl. No</th>
//             <th>Pic</th>
//             <th>Name</th>
//             <th>Mobile</th>
//             <th>Email</th>
//             <th>Course</th>
//             <th>Mode</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {students.length > 0 ? (
//             students.map((student, index) => (
//               <tr key={student.id}>
//                 <td>{index + 1}</td>
//                 <td>
//                   {student.picture ? (
//                     <img
//                       src={student.picture}
//                       alt="profile"
//                       className="profile-pic"
//                       style={{
//                         width: "50px",
//                         height: "50px",
//                         borderRadius: "50%",
//                       }}
//                     />
//                   ) : (
//                     "No Image"
//                   )}
//                 </td>
//                 <td>
//                   {student.firstName} {student.lastName}
//                 </td>
//                 <td>{student.mobile}</td>
//                 <td>{student.email}</td>
//                 <td>{student.course}</td>
//                 <td>{student.mode}</td>
//                 <td>
//                   <div
//                     style={{ display: "flex", gap: "5px", flexWrap: "wrap" }}
//                   >
//                     <button
//                       onClick={() => DisplayDetails(student.id)}
//                       className="btn btn-info"
//                     >
//                       View
//                     </button>
//                     <button
//                       onClick={() => EditDetails(student.id)}
//                       className="btn btn-primary"
//                     >
//                       Edit
//                     </button>
//                     <button
//                       onClick={() => RemoveDetails(student.id)}
//                       className="btn btn-danger"
//                     >
//                       Delete
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//             ))
//           ) : (
//             <tr>
//               <td colSpan="8">No students found</td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }
