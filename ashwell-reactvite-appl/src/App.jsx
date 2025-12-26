import React,{ useState } from 'react'

import CustomerList from './Components/getCustomers';

function App() {
  const [refresh, setRefresh] = useState(false);
  return (
    <div style={{ padding: "20px" }}>
      <h1>Service Ashwell - Customer Management</h1>
      
      <CustomerList key={refresh} />
      </div>
  );
}

export default App