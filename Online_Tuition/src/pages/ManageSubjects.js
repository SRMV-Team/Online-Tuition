// import React, { useState } from 'react';
// import '../styles/manageSubjects.css';

// const ManageSubjects = () => {
//   const [subjects, setSubjects] = useState([
//     {
//       name: 'English',
//       category: 'Regular',
//       price: 'Free',
//       image: 'https://via.placeholder.com/60x40?text=English',
//     },
//     {
//       name: 'Dance',
//       category: 'Explore More',
//       price: '₹500',
//       image: 'https://via.placeholder.com/60x40?text=Dance',
//     },
//   ]);

//   const [formData, setFormData] = useState({
//     name: '',
//     category: 'Regular',
//     price: '',
//     image: '',
//     preview: null,
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const previewURL = URL.createObjectURL(file);
//       setFormData((prev) => ({
//         ...prev,
//         image: previewURL,
//         preview: previewURL,
//       }));
//     }
//   };

//   const handleAddSubject = (e) => {
//     e.preventDefault();
//     if (formData.name.trim() === '') return;
//     setSubjects([...subjects, {
//       name: formData.name,
//       category: formData.category,
//       price: formData.price,
//       image: formData.image,
//     }]);
//     setFormData({
//       name: '',
//       category: 'Regular',
//       price: '',
//       image: '',
//       preview: null,
//     });
//   };

//   return (
//     <div className="manage-subjects-page">
//       <h2>📚 Manage Subjects</h2>

//       <form className="subject-form" onSubmit={handleAddSubject}>
//         <input
//           type="text"
//           name="name"
//           placeholder="Subject Name"
//           value={formData.name}
//           onChange={handleChange}
//           required
//         />
//         <select name="category" value={formData.category} onChange={handleChange}>
//           <option value="Regular">Regular</option>
//           <option value="Explore More">Explore More</option>
//         </select>
//         <input
//           type="text"
//           name="price"
//           placeholder="Price (e.g. ₹500 or Free)"
//           value={formData.price}
//           onChange={handleChange}
//         />
//         <input
//           type="file"
//           accept="image/*"
//           onChange={handleImageUpload}
//         />
//         <button type="submit">Add Subject</button>
//       </form>

//       <div className="subject-list">
//         <h3>All Subjects</h3>
//         <table className="subject-table">
//           <thead>
//             <tr>
//               <th>Image</th>
//               <th>Subject Name</th>
//               <th>Category</th>
//               <th>Price</th>
//             </tr>
//           </thead>
//           <tbody>
//             {subjects.map((subject, index) => (
//               <tr key={index}>
//                 <td data-label="Image">
//                   {subject.image ? (
//                     <img
//                       src={subject.image}
//                       alt={subject.name}
//                       className="subject-image"
//                     />
//                   ) : (
//                     '—'
//                   )}
//                 </td>
//                 <td data-label="Subject Name">{subject.name}</td>
//                 <td data-label="Category">{subject.category}</td>
//                 <td data-label="Price">{subject.price}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default ManageSubjects;
















import React, { useState } from 'react';
import '../styles/manageSubjects.css';

const ManageSubjects = () => {
  const [subjects, setSubjects] = useState([
    {
      name: 'English',
      category: 'Regular',
      price: 'Free',
      image: 'https://via.placeholder.com/60x40?text=English',
      teacher: 'Mrs. Sharma',
      classes: ['6', '7']
    },
    {
      name: 'Dance',
      category: 'Explore More',
      price: '₹500',
      image: 'https://via.placeholder.com/60x40?text=Dance',
      teacher: 'Mr. Ravi',
      classes: ['8', '9']
    },
  ]);

  const [formData, setFormData] = useState({
    name: '',
    category: 'Regular',
    price: '',
    image: '',
    preview: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const previewURL = URL.createObjectURL(file);
      setFormData((prev) => ({
        ...prev,
        image: previewURL,
        preview: previewURL,
      }));
    }
  };

  const handleAddSubject = (e) => {
    e.preventDefault();
    if (formData.name.trim() === '') return;

    setSubjects([
      ...subjects,
      {
        name: formData.name,
        category: formData.category,
        price: formData.price || 'Free',
        image: formData.image,
        teacher: null, // assigned later via ManageTeachers
        classes: [],   // assigned later via ManageTeachers
      }
    ]);

    setFormData({
      name: '',
      category: 'Regular',
      price: '',
      image: '',
      preview: null,
    });
  };

  return (
    <div className="manage-subjects-page">
      <h2>📚 Manage Subjects (Admin)</h2>

      <form className="subject-form" onSubmit={handleAddSubject}>
        <input
          type="text"
          name="name"
          placeholder="Subject Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <select name="category" value={formData.category} onChange={handleChange}>
          <option value="Regular">Regular</option>
          <option value="Explore More">Explore More</option>
        </select>
        <input
          type="text"
          name="price"
          placeholder="Price (e.g. ₹500 or Free)"
          value={formData.price}
          onChange={handleChange}
        />
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
        />
        <button type="submit">Add Subject</button>
      </form>

      <div className="subject-list">
        <h3>All Subjects</h3>
        <table className="subject-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Subject Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Teacher</th>
              <th>Classes</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((subject, index) => (
              <tr key={index}>
                <td data-label="Image">
                  {subject.image ? (
                    <img
                      src={subject.image}
                      alt={subject.name}
                      className="subject-image"
                    />
                  ) : '—'}
                </td>
                <td data-label="Subject Name">{subject.name}</td>
                <td data-label="Category">{subject.category}</td>
                <td data-label="Price">{subject.price}</td>
                <td data-label="Teacher">{subject.teacher || '—'}</td>
                <td data-label="Classes">{subject.classes?.join(', ') || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageSubjects;
