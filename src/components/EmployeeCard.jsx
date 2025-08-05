import React from 'react'

const EmployeeCard=({employee}) => {
    const { firstName, lastName,email,phone,image,company } = employee;
    return (
        <div className='bg-white shadow-md rounded-lg p-4 text-center'>
            <img src={image} alt={`${firstName} ${lastName}`} className='h-40 mx-auto'></img>
            <h2 className='text-lg font-bold mt-2'>{firstName} {lastName}</h2>
            <p className='text-gray-600'>${email}</p>
            <p className='text-sm text-gray-500'>{phone}</p>
            <p className='text-sm text-gray-500'>{company.title} - {company.department}</p>
        </div>
    );

}

export default EmployeeCard;