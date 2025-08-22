import { useState } from "react"
import React from 'react';
import EmpForm from "./components/EmpForm"
import EmpTable from "./components/EmpTable";


function App() {
  const [formData, setFormData] = useState([]);

  const handleFormSubmit = (data) => {
    setFormData([...formData, data]);
  }

  return (
    <>
      <EmpForm onFormSubmit={handleFormSubmit} />
      <EmpTable data={formData} />
    </>
  )
}

export default App
