// AssignTeacherPage.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/assignTeachers.css';

const classOptions = ['6', '7', '8', '9', '10', '11', '12'];
const subjectOptions = ['Maths', 'Science', 'Physics', 'Chemistry', 'Biology', 'English', 'History'];

const AssignTeacherPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [teacher, setTeacher] = useState(null);
  const [assignedClass, setAssignedClass] = useState('');
  const [assignedSubject, setAssignedSubject] = useState('');

  useEffect(() => {
    axios.get(`http://localhost:5000/api/admin/teachers/${id}`)
      .then(res => {
        setTeacher(res.data);
        setAssignedClass(res.data.classAssigned || '');
        setAssignedSubject(res.data.subjects?.[0] || '');
      })
      .catch(err => {
        console.error('Failed to fetch teacher details:', err);
        alert('Error loading teacher data.');
      });
  }, [id]);

  const handleConfirm = async () => {
    if (!assignedClass || !assignedSubject) {
      alert("Please assign both class and subject.");
      return;
    }

    try {
      const res = await axios.post(`http://localhost:5000/api/admin/teachers/${id}/assign`, {
        classAssigned: assignedClass,
        subjects: [assignedSubject]
      });

      alert(res.data.message);
      navigate('/admin/manage-teachers');
    } catch (error) {
      console.error('Assignment error:', error);
      alert('Failed to assign class and subject.');
    }
  };

  if (!teacher) return <p>Loading teacher details...</p>;

  return (
    <div className="assign-page">
      <h2>Assign Class & Subject to {teacher.salutation} {teacher.firstName}</h2>

      <div className="assignment-form">
        <label>
          Assigned Class:
          <select
            value={assignedClass}
            onChange={(e) => setAssignedClass(e.target.value)}
          >
            <option value="">Select Class</option>
            {classOptions.map(cls => (
              <option key={cls} value={cls}>{cls}</option>
            ))}
          </select>
        </label>

        <label>
          Assigned Subject:
          <select
            value={assignedSubject}
            onChange={(e) => setAssignedSubject(e.target.value)}
          >
            <option value="">Select Subject</option>
            {subjectOptions.map(sub => (
              <option key={sub} value={sub}>{sub}</option>
            ))}
          </select>
        </label>

        <button onClick={handleConfirm} className="confirm-btn">Confirm Assignment</button>
      </div>
    </div>
  );
};

export default AssignTeacherPage;
