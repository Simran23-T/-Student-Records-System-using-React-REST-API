// //C:\Users\admin\Desktop\BESANT\PROJECTS\React-student\studentdata\src\EditStudent.js

import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

export function EditStudent() {
  const { studentid } = useParams();

  // ✅ Proper initialization to avoid `.length` on undefined
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [place, setPlace] = useState("");
  const [phone, setPhone] = useState("");
  const [validation, setValidation] = useState(false);
  const navigate = useNavigate();

  // ✅ Safe fetch with fallback for undefined data
  useEffect(() => {
    fetch("http://localhost:8000/students/" + studentid)
      .then((res) => res.json())
      .then((data) => {
        setId(data.id);
        setName(data.name);
        setPlace(data.place);
        setPhone(data.phone);
      })
      .catch((err) => console.log(err.message));
  }, [studentid]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const studentData = { id, name, place, phone };

    fetch("http://localhost:8000/students/" + studentid, {
      method: "PUT",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(studentData),
    })
      .then((res) => {
        alert("Student Data Updated successfully");
        navigate("/");
      })
      .catch((err) => console.log(err.message));
  };

  return (
    <div className="container">
      <h2>Edit Student</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="id">ID:</label>
        <input
          type="text"
          id="id"
          name="id"
          required
          value={id}
          onChange={(e) => setId(e.target.value)}
          onMouseDown={() => setValidation(true)}
        />
        {id?.length === 0 && validation && (
          <span className="errorMsg">Please Enter your Id</span>
        )}

        <label htmlFor="name">Name:</label>
        <input
          type="text"
          id="name"
          name="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          onMouseDown={() => setValidation(true)}
        />
        {name?.length === 0 && validation && (
          <span className="errorMsg">Please Enter your name</span>
        )}

        <label htmlFor="place">Place:</label>
        <input
          type="text"
          id="place"
          name="place"
          required
          value={place}
          onChange={(e) => setPlace(e.target.value)}
          onMouseDown={() => setValidation(true)}
        />
        {place?.length === 0 && validation && (
          <span className="errorMsg">Please Enter your Place</span>
        )}

        <label htmlFor="phone">Phone:</label>
        <input
          type="text"
          id="phone"
          name="phone"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          onMouseDown={() => setValidation(true)}
        />
        {phone?.length === 0 && validation && (
          <span className="errorMsg">Please Enter your Phone Number</span>
        )}

        <div>
          <button className="btn btn-save">Save</button>
          <Link to="/" className="btn btn-Back">
            Back To Home
          </Link>
        </div>
      </form>
    </div>
  );
}


//--------------------------------------------------------

// import { useEffect, useState } from "react";
// import { useParams, useNavigate, Link } from "react-router-dom";

// export function EditStudent() {
//   const { studentid } = useParams();
//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     firstName: "",
//     lastName: "",
//     mobile: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//     dob: "",
//     gender: "",
//     picture: "",
//     course: "",
//     mode: "",
//     joiningDate: "",
//     duration: "",
//   });

//   useEffect(() => {
//     fetch("http://localhost:8000/students/" + studentid)
//       .then((res) => res.json())
//       .then((data) => setForm(data))
//       .catch((err) => console.log(err.message));
//   }, [studentid]);

//   const handleChange = (e) => {
//     const { name, value, type, files } = e.target;
//     if (type === "file") {
//       const reader = new FileReader();
//       reader.onload = () => {
//         setForm({ ...form, picture: reader.result });
//       };
//       reader.readAsDataURL(files[0]);
//     } else {
//       setForm({ ...form, [name]: value });
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (form.password !== form.confirmPassword) {
//       alert("Passwords do not match");
//       return;
//     }

//     fetch("http://localhost:8000/students/" + studentid, {
//       method: "PUT",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(form),
//     })
//       .then(() => {
//         alert("Student updated successfully!");
//         navigate("/");
//       })
//       .catch((err) => console.log(err.message));
//   };

//   return (
//     <div className="container">
//       <h2>Edit Student</h2>
//       <form onSubmit={handleSubmit}>
//         <fieldset>
//           <legend>Personal Details</legend>
//           <input
//             name="firstName"
//             placeholder="First Name"
//             value={form.firstName}
//             onChange={handleChange}
//             required
//           />
//           <input
//             name="lastName"
//             placeholder="Last Name"
//             value={form.lastName}
//             onChange={handleChange}
//             required
//           />
//           <input
//             name="mobile"
//             placeholder="Mobile"
//             value={form.mobile}
//             onChange={handleChange}
//             required
//           />
//           <input
//             name="email"
//             placeholder="Email"
//             value={form.email}
//             onChange={handleChange}
//             required
//           />
//           <input
//             name="password"
//             type="password"
//             placeholder="Password"
//             value={form.password}
//             onChange={handleChange}
//             required
//           />
//           <input
//             name="confirmPassword"
//             type="password"
//             placeholder="Confirm Password"
//             value={form.confirmPassword}
//             onChange={handleChange}
//             required
//           />
//           <input
//             name="dob"
//             type="date"
//             value={form.dob}
//             onChange={handleChange}
//             required
//           />
//           <div>
//             <label>
//               <input
//                 type="radio"
//                 name="gender"
//                 value="Male"
//                 onChange={handleChange}
//                 checked={form.gender === "Male"}
//               />{" "}
//               Male
//             </label>
//             <label>
//               <input
//                 type="radio"
//                 name="gender"
//                 value="Female"
//                 onChange={handleChange}
//                 checked={form.gender === "Female"}
//               />{" "}
//               Female
//             </label>
//             <label>
//               <input
//                 type="radio"
//                 name="gender"
//                 value="Custom"
//                 onChange={handleChange}
//                 checked={form.gender === "Custom"}
//               />{" "}
//               Custom
//             </label>
//           </div>
//           <input
//             name="picture"
//             type="file"
//             accept="image/*"
//             onChange={handleChange}
//           />
//         </fieldset>

//         <fieldset>
//           <legend>Course Details</legend>
//           <select
//             name="course"
//             value={form.course}
//             onChange={handleChange}
//             required
//           >
//             <option value="">Select Course</option>
//             <option>Full Stack Developer</option>
//             <option>Cloud</option>
//             <option>Testing</option>
//             <option>Data Analyst</option>
//             <option>Data Science</option>
//             <option>UI/UX</option>
//           </select>
//           <div>
//             <label>
//               <input
//                 type="radio"
//                 name="mode"
//                 value="Online"
//                 onChange={handleChange}
//                 checked={form.mode === "Online"}
//               />{" "}
//               Online
//             </label>
//             <label>
//               <input
//                 type="radio"
//                 name="mode"
//                 value="Offline"
//                 onChange={handleChange}
//                 checked={form.mode === "Offline"}
//               />{" "}
//               Offline
//             </label>
//           </div>
//           <input
//             name="joiningDate"
//             type="date"
//             value={form.joiningDate}
//             onChange={handleChange}
//             required
//           />
//           <select
//             name="duration"
//             value={form.duration}
//             onChange={handleChange}
//             required
//           >
//             <option value="">Select Duration</option>
//             <option>3 months</option>
//             <option>4 months</option>
//             <option>5 months</option>
//             <option>6 months</option>
//           </select>
//         </fieldset>

//         <div>
//           <button type="submit" className="btn btn-save">
//             Update
//           </button>
//           <Link to="/" className="btn btn-Back">
//             Back To Home
//           </Link>
//         </div>
//       </form>
//     </div>
//   );
// }
