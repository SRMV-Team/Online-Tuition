import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ApprovedTeachers = () => {
  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/admin/teachers/approved')
      .then(res => setTeachers(res.data))
      .catch(err => console.error('Failed to fetch approved teachers', err));
  }, []);

  return (
    <div className="approved-teachers-page">
      <h2>Approved Teachers</h2>
      <div className="teacher-list">
        {teachers.length === 0 ? (
          <p>No approved and assigned teachers.</p>
        ) : (
          teachers.map(teacher => (
            <div key={teacher._id} className="teacher-card">
              <h3>{teacher.salutation} {teacher.firstName} {teacher.lastName}</h3>
              <p><strong>Email:</strong> {teacher.email}</p>
              <p><strong>Phone:</strong> {teacher.mobile}</p>
              <p><strong>Assigned Class:</strong> {teacher.classAssigned || '-'}</p>
              <p><strong>Subjects:</strong> {teacher.subjects?.join(", ") || '-'}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ApprovedTeachers;



