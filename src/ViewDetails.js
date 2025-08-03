//C:\Users\admin\Desktop\BESANT\PROJECTS\React-student\studentdata\src\ViewDetails.js
// C:\Users\admin\Desktop\BESANT\PROJECTS\React-student\studentdata\src\ViewDetails.js

import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";

export function ViewDetails() {
  const { studentid } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8000/students/" + studentid)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Student not found");
        }
        return res.json();
      })
      .then((data) => {
        if (!data.id) {
          alert("Student not found!");
          navigate("/");
        } else {
          setStudent(data);
        }
      })
      .catch((err) => {
        console.log(err.message);
        alert("Failed to fetch student data.");
        navigate("/");
      });
  }, [studentid, navigate]);

  return (
    <div className="container">
      <h2>Student Details</h2>

      {student ? (
        <div className="details-box">
          <div className="detail-item">
            <strong>ID:</strong>
            <span>{student.id}</span>
          </div>
          <div className="detail-item">
            <strong>Name:</strong>
            <span>{student.name}</span>
          </div>
          <div className="detail-item">
            <strong>Place:</strong>
            <span>{student.place}</span>
          </div>
          <div className="detail-item">
            <strong>Phone:</strong>
            <span>{student.phone}</span>
          </div>
          <Link to="/" className="btn btn-Back">
            Back To Home
          </Link>
        </div>
      ) : (
        <p>Loading student details...</p>
      )}
    </div>
  );
}

//----------------------

// import { useEffect, useState } from "react";
// import { Link, useParams } from "react-router-dom";

// export function ViewDetails() {
//   const { studentid } = useParams();
//   const [form, setForm] = useState({});

//   useEffect(() => {
//     fetch("http://localhost:8000/students/" + studentid)
//       .then((res) => res.json())
//       .then((data) => setForm(data))
//       .catch((err) => console.log(err.message));
//   }, [studentid]);

//   return (
//     <div className="container">
//       <h2>Student Details</h2>
//       {form.picture && (
//         <img src={form.picture} alt="profile" className="profile-pic" />
//       )}
//       <p>
//         <strong>Name:</strong> {form.firstName} {form.lastName}
//       </p>
//       <p>
//         <strong>Mobile:</strong> {form.mobile}
//       </p>
//       <p>
//         <strong>Email:</strong> {form.email}
//       </p>
//       <p>
//         <strong>DOB:</strong> {form.dob}
//       </p>
//       <p>
//         <strong>Gender:</strong> {form.gender}
//       </p>
//       <p>
//         <strong>Course:</strong> {form.course}
//       </p>
//       <p>
//         <strong>Mode:</strong> {form.mode}
//       </p>
//       <p>
//         <strong>Joining Date:</strong> {form.joiningDate}
//       </p>
//       <p>
//         <strong>Duration:</strong> {form.duration}
//       </p>
//       <Link to="/" className="btn btn-Back">
//         Back To Home
//       </Link>
//     </div>
//   );
// }
