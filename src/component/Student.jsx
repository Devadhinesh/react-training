import React from 'react'

function Students(){
    let Name = "Ram"
    let Age = 25
    let course = "Python for Beginners"
    let city = "Erode"
    return(
        <>
        <h1 className='heading'>Student Details</h1>
        <div className='card'>
            <p><b>Name:</b>{Name}</p>
            <p><b>Age:</b>{Age}</p>
            <p><b>Course:</b>{course}</p>
            <p><b>City:</b>{city}</p>
        </div>
        </>
        
    )
}

export default Students

// Create a component that displays student details:

// Name
// Age
// Course
// City
// Display it inside a card design.