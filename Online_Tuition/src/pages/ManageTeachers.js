// // import React, { useState, useEffect } from 'react';
// // import axios from 'axios';
// // import '../styles/manageTeachers.css';
// // import { useNavigate } from 'react-router-dom';

// // const ManageTeachers = () => {
// //   const navigate = useNavigate();
// //   const [teachers, setTeachers] = useState([]);

// //   // Fetch pending teachers from backend
// //   useEffect(() => {
// //     axios.get('http://localhost:5000/api/admin/teachers/pending')
// //       .then(res => setTeachers(res.data))
// //       .catch(err => console.error('Failed to fetch teachers', err));
// //   }, []);

// //   const handleStatusChange = async (id, status) => {
// //     try {
// //       const res = await axios.put(`http://localhost:5000/api/admin/teachers/${id}/status`, { status });

// //       if (status === true) {
// //         // Navigate first before removing from UI
// //         navigate(`/admin/assign/${id}`);
// //       } else {
// //         // Remove teacher from list if rejected
// //         setTeachers(prev => prev.filter(t => t._id !== id));
// //       }

// //       alert(res.data.message);
// //     } catch (err) {
// //       console.error('Status update failed', err);
// //       alert('Something went wrong while updating teacher status.');
// //     }
// //   };


// //   // Remove from UI (not from DB)
// //   const handleDelete = (id) => {
// //     setTeachers(prev => prev.filter(t => t._id !== id));
// //   };

// //   return (
// //     <div className="manage-teachers-page">
// //       <h2>Admin - Manage Teachers</h2>

// //       <div className="teacher-list">
// //         {teachers.length === 0 ? (
// //           <p>No pending teachers to review.</p>
// //         ) : (
// //           teachers.map((teacher) => (
// //             <div className="teacher-card" key={teacher._id}>
// //               <h3>{teacher.salutation} {teacher.firstName} {teacher.lastName}</h3>
// //               <p><strong>Email:</strong> {teacher.email}</p>
// //               <p><strong>Phone:</strong> {teacher.mobile}</p>
// //               <p><strong>Preferred Subjects:</strong> {teacher.preferredSubjects?.length > 0 ? teacher.preferredSubjects.join(", ") : "-"}</p>
// //               <p><strong>Proof:</strong> <a href={teacher.proof || '#'} target="_blank" rel="noreferrer">View File</a></p>
// //               <p><strong>Status:</strong> Waiting</p>

// //               <div className="admin-actions">
// //                 <button onClick={() => handleStatusChange(teacher._id, true)} className="approve-btn">Approve</button>
// //                 <button onClick={() => handleStatusChange(teacher._id, false)} className="reject-btn">Reject</button>
// //                 <button onClick={() => handleDelete(teacher._id)} className="delete-btn">Remove</button>
// //               </div>
// //             </div>
// //           ))
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // export default ManageTeachers;









// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import '../styles/manageTeachers.css';
// import { useNavigate } from 'react-router-dom';

// const ManageTeachers = () => {
//   const navigate = useNavigate();
//   const [teachers, setTeachers] = useState([]);
//   const [search, setSearch] = useState('');

//   useEffect(() => {
//     axios.get('http://localhost:5000/api/admin/teachers/pending')
//       .then(res => setTeachers(res.data))
//       .catch(err => console.error('Failed to fetch teachers', err));
//   }, []);

//   const handleStatusChange = async (id, status) => {
//     try {
//       const res = await axios.put(`http://localhost:5000/api/admin/teachers/${id}/status`, { status });

//       if (status === true) {
//         navigate(`/admin/assign/${id}`);
//       } else {
//         setTeachers(prev => prev.filter(t => t._id !== id));
//       }

//       alert(res.data.message);
//     } catch (err) {
//       console.error('Status update failed', err);
//       alert('Something went wrong while updating teacher status.');
//     }
//   };

//   const handleDelete = (id) => {
//     setTeachers(prev => prev.filter(t => t._id !== id));
//   };

//   const filteredTeachers = teachers.filter(t =>
//     `${t.firstName} ${t.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
//     (t.email && t.email.toLowerCase().includes(search.toLowerCase()))
//   );

//   return (
//     <div className="manage-teachers-page">
//       <h2>Manage Teachers</h2>

//       <input
//         type="text"
//         className="search-bar"
//         placeholder="Search by name or email..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//       />

//       <table className="teachers-table">
//         <thead>
//           <tr>
//             <th>Name</th>
//             <th>Email</th>
//             <th>Phone</th>
//             <th>Preferred Subjects</th>
//             <th>Proof</th>
//             <th>Status</th>
//             <th>Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {filteredTeachers.length === 0 ? (
//             <tr>
//               <td colSpan="7">No pending teachers found.</td>
//             </tr>
//           ) : (
//             filteredTeachers.map((teacher) => (
//               <tr key={teacher._id}>
//                 <td data-label="Name">{`${teacher.salutation || ''} ${teacher.firstName} ${teacher.lastName}`.trim()}</td>
//                 <td data-label="Email">{teacher.email}</td>
//                 <td data-label="Phone">{teacher.mobile}</td>
//                 <td data-label="Subjects">
//                   {teacher.preferredSubjects?.length > 0
//                     ? teacher.preferredSubjects.join(', ')
//                     : '—'}
//                 </td>
//                 <td data-label="Proof">
//                   {teacher.proof ? (
//                     <a href={teacher.proof} target="_blank" rel="noreferrer">View</a>
//                   ) : '—'}
//                 </td>
//                 <td data-label="Status">
//                   <span className="status pending">Pending</span>
//                 </td>
//                 <td data-label="Actions">
//                   <button
//                     onClick={() => handleStatusChange(teacher._id, true)}
//                     className="approve-btn"
//                   >
//                     Approve
//                   </button>
//                   <button
//                     onClick={() => handleStatusChange(teacher._id, false)}
//                     className="reject-btn"
//                   >
//                     Reject
//                   </button>
//                   <button
//                     onClick={() => handleDelete(teacher._id)}
//                     className="delete-btn"
//                   >
//                     Remove
//                   </button>
//                 </td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default ManageTeachers;

















// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import '../styles/manageTeachers.css';
// import { useNavigate } from 'react-router-dom';
// import { FaCheck, FaTimes, FaTrash } from 'react-icons/fa'; // <-- Import icons

// const ManageTeachers = () => {
//   const navigate = useNavigate();
//   const [teachers, setTeachers] = useState([]);
//   const [search, setSearch] = useState('');
//   const [approvedTeachers, setApprovedTeachers] = useState([]);


//   // useEffect(() => {
//   //   axios.get('http://localhost:5000/api/admin/teachers/pending')
//   //     .then(res => setTeachers(res.data))
//   //     .catch(err => console.error('Failed to fetch teachers', err));
//   // }, []);

//   useEffect(() => {
//     // Fetch pending teachers
//     axios.get('http://localhost:5000/api/admin/teachers/pending')
//       .then(res => setTeachers(res.data))
//       .catch(err => console.error('Failed to fetch teachers', err));

//     // Fetch approved teachers
//     axios.get('http://localhost:5000/api/admin/teachers/approved')
//       .then(res => setApprovedTeachers(res.data))
//       .catch(err => console.error('Failed to fetch approved teachers', err));
//   }, []);

//   const handleStatusChange = async (id, status) => {
//     try {
//       const res = await axios.put(`http://localhost:5000/api/admin/teachers/${id}/status`, { status });

//       if (status === true) {
//         navigate(`/admin/assign/${id}`);
//       } else {
//         setTeachers(prev => prev.filter(t => t._id !== id));
//       }

//       alert(res.data.message);
//     } catch (err) {
//       console.error('Status update failed', err);
//       alert('Something went wrong while updating teacher status.');
//     }
//   };

//   const handleDelete = (id) => {
//     setTeachers(prev => prev.filter(t => t._id !== id));
//   };

//   const filteredTeachers = teachers.filter(t =>
//     `${t.firstName} ${t.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
//     (t.email && t.email.toLowerCase().includes(search.toLowerCase()))
//   );

//   return (
//     <div className="manage-teachers-page">
//       <h2>Manage Teachers</h2>

//       <input
//         type="text"
//         className="search-bar"
//         placeholder="Search by name or email..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//       />

//       <table className="teachers-table">
//         <thead>
//           <tr>
//             <th>Name</th>
//             <th>Email</th>
//             <th>Phone</th>
//             <th>Preferred Subjects</th>
//             <th>Proof</th>
//             <th>Status</th>
//             <th>Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {filteredTeachers.length === 0 ? (
//             <tr>
//               <td colSpan="7">No pending teachers found.</td>
//             </tr>
//           ) : (
//             filteredTeachers.map((teacher) => (
//               <tr key={teacher._id}>
//                 <td data-label="Name">{`${teacher.salutation || ''} ${teacher.firstName} ${teacher.lastName}`.trim()}</td>
//                 <td data-label="Email">{teacher.email}</td>
//                 <td data-label="Phone">{teacher.mobile}</td>
//                 <td data-label="Subjects">
//                   {teacher.preferredSubjects?.length > 0
//                     ? teacher.preferredSubjects.join(', ')
//                     : '—'}
//                 </td>
//                 <td data-label="Proof">
//                   {teacher.proof ? (
//                     <a href={teacher.proof} target="_blank" rel="noreferrer">View</a>
//                   ) : '—'}
//                 </td>
//                 <td data-label="Status">
//                   <span className="status pending">Pending</span>
//                 </td>
//                 <td data-label="Actions" className='action-btns'>
//                   <button
//                     onClick={() => handleStatusChange(teacher._id, true)}
//                     className="approve-btn"
//                   >
//                     <FaCheck />
//                   </button>
//                   <button
//                     onClick={() => handleStatusChange(teacher._id, false)}
//                     className="reject-btn"
//                   >
//                     <FaTimes />
//                   </button>
//                   <button
//                     onClick={() => handleDelete(teacher._id)}
//                     className="delete-btn"
//                   >
//                     <FaTrash />
//                   </button>
//                 </td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default ManageTeachers;






import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/manageTeachers.css';
import { useNavigate } from 'react-router-dom';
import { FaCheck, FaTimes, FaTrash } from 'react-icons/fa';

const ManageTeachers = () => {
  const navigate = useNavigate();
  const [teachers, setTeachers] = useState([]);
  const [search, setSearch] = useState('');
  const [approvedTeachers, setApprovedTeachers] = useState([]);

  useEffect(() => {
    // Fetch pending teachers
    axios.get('http://localhost:5000/api/admin/teachers/pending')
      .then(res => setTeachers(res.data))
      .catch(err => console.error('Failed to fetch teachers', err));

    // Fetch approved teachers
    axios.get('http://localhost:5000/api/admin/teachers/approved')
      .then(res => setApprovedTeachers(res.data))
      .catch(err => console.error('Failed to fetch approved teachers', err));
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      const res = await axios.put(`http://localhost:5000/api/admin/teachers/${id}/status`, { status });

      if (status === true) {
        navigate(`/admin/assign/${id}`);
      } else {
        setTeachers(prev => prev.filter(t => t._id !== id));
      }

      alert(res.data.message);
    } catch (err) {
      console.error('Status update failed', err);
      alert('Something went wrong while updating teacher status.');
    }
  };

  const handleDelete = (id) => {
    setTeachers(prev => prev.filter(t => t._id !== id));
    // You can also call an API to delete from DB if needed
  };

  const filteredTeachers = teachers.filter(t =>
    `${t.firstName} ${t.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
    (t.email && t.email.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="manage-teachers-page">
      <h2>Manage Teachers</h2>

      <input
        type="text"
        className="search-bar"
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Pending Teachers */}
      <h3 className="section-heading">Pending Approvals</h3>
      <table className="teachers-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Preferred Subjects</th>
            <th>Proof</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredTeachers.length === 0 ? (
            <tr>
              <td colSpan="7">No pending teachers found.</td>
            </tr>
          ) : (
            filteredTeachers.map((teacher) => (
              <tr key={teacher._id}>
                <td data-label="Name">{`${teacher.salutation || ''} ${teacher.firstName} ${teacher.lastName}`.trim()}</td>
                <td data-label="Email">{teacher.email}</td>
                <td data-label="Phone">{teacher.mobile}</td>
                <td data-label="Subjects">
                  {teacher.preferredSubjects?.length > 0
                    ? teacher.preferredSubjects.join(', ')
                    : '—'}
                </td>
                <td data-label="Proof">
                  {teacher.proof ? (
                    <a href={teacher.proof} target="_blank" rel="noreferrer">View</a>
                  ) : '—'}
                </td>
                <td data-label="Status">
                  <span className="status pending">Pending</span>
                </td>
                <td data-label="Actions" className="action-btns">
                  <button
                    onClick={() => handleStatusChange(teacher._id, true)}
                    className="approve-btn"
                    title="Approve"
                  >
                    <FaCheck />
                  </button>
                  <button
                    onClick={() => handleStatusChange(teacher._id, false)}
                    className="reject-btn"
                    title="Reject"
                  >
                    <FaTimes />
                  </button>
                  <button
                    onClick={() => handleDelete(teacher._id)}
                    className="delete-btn"
                    title="Delete"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Approved Teachers */}
      <h3 className="section-heading">Approved & Assigned Teachers</h3>
      <table className="teachers-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Assigned Class</th>
            <th>Subjects</th>
          </tr>
        </thead>

        <tbody>
          {approvedTeachers.length === 0 ? (
            <tr>
              <td colSpan="5">No approved teachers found.</td>
            </tr>
          ) : (
            approvedTeachers.map((teacher) => (
              <tr key={teacher._id}>
                <td data-label="Name">{`${teacher.salutation || ''} ${teacher.firstName} ${teacher.lastName}`.trim()}</td>
                <td data-label="Email">{teacher.email}</td>
                <td data-label="Phone">{teacher.mobile}</td>
                <td data-label="Class">{teacher.classAssigned}</td>
                <td data-label="Subjects">
                  {teacher.subjects?.length > 0 ? teacher.subjects.join(', ') : '—'}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ManageTeachers;
