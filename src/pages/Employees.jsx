import React, {useEffect, useState} from 'react';
import axios from 'axios';
import EmployeeCard from '../components/EmployeeCard';
import Image from './../assets/emi.jpg';

const Employees = () => {
  const [data, setData]=useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(()=>{
    axios.get('https://dummyjson.com/users')
    .then((res)=>{
      setData(res.data.users);
      setLoading(false);
    })
    .catch((err)=>{
      setError('Error fetching data');
      setLoading(false);
    });
  }, []);
  if(loading){
    return <p className='text-center text-blue-500 text-xl'>Loading...</p>;
  }
  if(error){
    return <p className='text-center text-red-500 text-xl'>{error}</p>;  
}

return (
  <><div className='p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6' style={{backgroundImage: `url(${Image})`, backgroundSize: 'cover'}}>
    {data.map((item) => (
      <EmployeeCard key={item.id} employee={item} />
    ))}
  </div><footer className="bg-black bg-opacity-70 text-white text-center py-4 ">
      <p>&copy; 2025 EmployeeDesk. All rights reserved.</p>
    </footer></>
);
};

export default Employees;
