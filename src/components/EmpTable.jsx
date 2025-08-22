import React from 'react';

const EmpTable = ({ data }) => {
  return (
    <>
      <h2>Employee List</h2>
      {data.map((d, idx) => (
        <ul key={idx}>
          <li><strong>Name:</strong> {d.EmpName}</li>
          <li><strong>Code:</strong> {d.EmpCode}</li>
          <li><strong>Designation:</strong> {d.Designation}</li>
          <li><strong>Address:</strong> {d.Address}</li>
        </ul>
      ))}
    </>
  );
};

export default EmpTable;
