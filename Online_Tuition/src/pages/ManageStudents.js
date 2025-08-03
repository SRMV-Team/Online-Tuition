import React, { useEffect, useState } from 'react';
import '../styles/manageStudents.css';

const ManageStudents = () => {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');

  // Fetch students from backend
  useEffect(() => {
    fetch('http://localhost:5000/api/student')
      .then(async res => {
        const contentType = res.headers.get("content-type");
        if (!contentType || !contentType.includes("application/json")) {
          const text = await res.text();
          console.error("Not JSON response:", text);
          throw new Error("Server did not return JSON");
        }
        return res.json();
      })
      .then(data => setStudents(data))
      .catch(err => console.error('Failed to fetch students:', err));
  }, []);

  // Approve or reject a student
  const handleApproval = async (id, status) => {
    try {
      const res = await fetch(`http://localhost:5000/api/student/${id}/approve`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });

      if (!res.ok) throw new Error('Approval failed');

      const updated = await res.json();

      setStudents(prev =>
        prev.map(stu => (stu._id === id ? updated : stu))
      );

      if (status === 'Approved') {
        alert(`✅ Approval email sent to ${updated.email}`);
      }
    } catch (err) {
      console.error(err);
      alert('❌ Error processing approval');
    }
  };

  const togglePayment = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/student/${id}/payment`, {
        method: 'PUT'
      });

      if (!res.ok) throw new Error('Payment toggle failed');

      const updated = await res.json();

      setStudents(prev =>
        prev.map(stu => (stu._id === id ? updated : stu))
      );
    } catch (err) {
      console.error(err);
      alert('❌ Error updating payment status');
    }
  };

  // const handleApproval = async (id, status) => {
  //   try {
  //     const res = await fetch(`/api/student/${id}/approve`, {
  //       method: 'PUT',
  //       headers: { 'Content-Type': 'application/json' },
  //       body: JSON.stringify({ status })
  //     });

  //     if (!res.ok) throw new Error('Approval failed');

  //     const updated = await res.json();

  //     setStudents(prev =>
  //       prev.map(stu => (stu._id === id ? updated : stu))
  //     );

  //     if (status === 'Approved') {
  //       alert(`✅ Approval email sent to ${updated.email}`);
  //     }
  //   } catch (err) {
  //     console.error(err);
  //     alert('❌ Error processing approval');
  //   }
  // };

  // Toggle payment status
  // const togglePayment = async (id) => {
  //   try {
  //     const res = await fetch(`/api/student/${id}/payment`, {
  //       method: 'PUT'
  //     });

  //     if (!res.ok) throw new Error('Payment toggle failed');

  //     const updated = await res.json();

  //     setStudents(prev =>
  //       prev.map(stu => (stu._id === id ? updated : stu))
  //     );
  //   } catch (err) {
  //     console.error(err);
  //     alert('❌ Error updating payment status');
  //   }
  // };

  // Filter students by name or class
  const filteredStudents = students.filter(stu =>
    (stu.name || `${stu.firstName} ${stu.lastName}` || '')
      .toLowerCase()
      .includes(search.toLowerCase()) ||
    (stu.class && stu.class.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="manage-students-page">
      <h2>Manage Students</h2>

      <input
        type="text"
        className="search-bar"
        placeholder="Search by name or class..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className="students-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Class</th>
            <th>Group</th>
            <th>EMIS No.</th>
            <th>Student Proof</th>
            <th>Payment</th>
            <th>Approval</th>
            <th>Registered</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.length === 0 ? (
            <tr>
              <td colSpan="10">No students found.</td>
            </tr>
          ) : (
            filteredStudents.map((stu) => (
              <tr key={stu._id}>
                <td data-label="Name">{`${stu.salutation || ''} ${stu.firstName || ''} ${stu.lastName || ''}`.trim()}</td>

                <td data-label="Email">{stu.email}</td>
                <td data-label="Class">{stu.class}</td>
                <td data-label="Group">{stu.group || '—'}</td>
                <td data-label="EMIS">{stu.emisNumber || '—'}</td>
                <td data-label="Proof">
                  {stu.proof ? (
                    <a href={`/${stu.proof}`} target="_blank" rel="noopener noreferrer">
                      View
                    </a>
                  ) : (
                    '—'
                  )}
                </td>
                <td data-label="Payment">
                  {stu.approvalStatus === 'Approved' ? (
                    <span className={stu.status === 'Paid' ? 'status paid' : 'status unpaid'}>
                      {stu.status}
                    </span>
                  ) : (
                    '—'
                  )}
                </td>
                <td data-label="Approval">
                  <span className={`status ${stu.approvalStatus?.toLowerCase()}`}>
                    {stu.approvalStatus}
                  </span>
                </td>
                <td data-label="Registered At">
                  {stu.registeredAt ? new Date(stu.registeredAt).toLocaleDateString() : '—'}
                </td>
                <td data-label="Action">
                  {stu.approvalStatus === 'Pending' ? (
                    <>
                      <button onClick={() => handleApproval(stu._id, 'Approved')} className="approve-btn">
                        Approve
                      </button>
                      <button onClick={() => handleApproval(stu._id, 'Rejected')} className="reject-btn">
                        Reject
                      </button>
                    </>
                  ) : stu.approvalStatus === 'Approved' ? (
                    <button onClick={() => togglePayment(stu._id)} className="toggle-btn">
                      Mark as {stu.status === 'Paid' ? 'Unpaid' : 'Paid'}
                    </button>
                  ) : (
                    'Rejected'
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ManageStudents;
