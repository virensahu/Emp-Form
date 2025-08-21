import { useState } from "react";

const EmpForm = ({ onFormSubmit }) => {
  const [localData, setLocalData] = useState({
    EmpName: '',
    EmpCode: '',
    Degination: '',
    Address: ''
  });

  const handleChange = (e) => {
    setLocalData({ ...localData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onFormSubmit(localData);
    alert('Form submitted successfully!');
    setLocalData({
      EmpName: '',
      EmpCode: '',
      Degination: '',
      Address: ''
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Employee Details Form</h2>
      {Object.keys(localData).map((key) => (
        <div key={key}>
          <label>{key.charAt(0).toUpperCase() + key.slice(1)}:</label>
          <input
            type="text"
            name={key}
            value={localData[key]}
            onChange={handleChange}
            required
          />
        </div>
      ))}
      <button type="submit">Submit</button>
    </form>
  );
};

export default EmpForm;
