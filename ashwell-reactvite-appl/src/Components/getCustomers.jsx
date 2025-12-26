import { useState } from "react";
import { getCustomerById } from "../Services/customerServices";


const CustomerList = () => {

    const [customers, setCustomers] = useState([]);
    const[id,setId]=useState('');

    const fetchCustomer = () => {
        if(!id) return;
        getCustomerById(id)
        .then(res => setCustomers([res.data])) 
        .catch(err => {
          console.error(err);
          setCustomers([]); 
        });
      

    };
    return ( <div> <h2>Find Customer by ID</h2> 
    <input type="number"
     placeholder="Enter Customer ID"
      value={id}
       onChange={e => setId(e.target.value)} />
        <button onClick={fetchCustomer}>Search</button>
        
         {customers.length > 0 ? (
            <ul>
               {customers.map(c => (
            <li key={c.customerId}>
              ID: {c.customerId}, Name: {c.customerFirstName}, Email: {c.customerEmail}
            </li>
          ))}
        </ul>
      ) : (
        id && <p>No customer found with ID {id}</p>
          )}
        </div>
      );
    };
        export default CustomerList;