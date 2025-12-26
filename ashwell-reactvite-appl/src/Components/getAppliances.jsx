import React, { useEffect, useState } from 'react';
import { getApplianceById } from '../Services/applianceServices'; 

const GetAppliances = () => {
    const [appliances, setAppliances] = useState([]);

    useEffect(() => {

        const fetchAppliances = async () => {
            try {
                const response = await getApplianceById(''); 
                setAppliances(response.data);
            } catch (error) {
                console.error('Error fetching appliances:', error);
            }
        };

        fetchAppliances();
    }, []);

    return (
        <div>
            <h1>Appliances List</h1>
            <ul>
                {appliances.map((appliance) => (
                    <li key={appliance.id}>{appliance.name}</li>
                ))}
            </ul>
        </div>
    );
};

export default GetAppliances;