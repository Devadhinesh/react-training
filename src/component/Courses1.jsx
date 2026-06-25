import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
function Courses1() {
    const courses = [
        {
            id: 1,
            title: "React Fundamentals",
            isPublished: true,
            instructor: { name: "Aadhi", experience: 5 },
            topics: ["JSX", "Components", "Props", "Hooks"],
        },
        {
            id: 2,
            title: "Advanced JavaScript",
            isPublished: false,
            instructor: { name: "Kaviyugan", experience: 8 },
            topics: ["Closures", "Promises", "Async/Await"],
        },
        {
            id: 3,
            title: "Python for Beginners",
            isPublished: true,
            instructor: { name: "Dharani", experience: 4 },
            topics: ["Syntax", "Loops", "Functions", "OOP"],
        },
    ];
    return (
        <div>
            <table class="table table-bordered">
                <thead>
                    <tr>
                        <th>Course Title</th>
                        <th>Instructor</th>
                        <th>Experience</th>
                        <th>Topics</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {courses.map((i) => (
                        <tr>
                            <td>{i.title}</td>
                            <td>{i.instructor.name}</td>
                            <td>{i.instructor.experience} Years</td>
                            <td>
                                <ul>
                                    {i.topics.map((topic,index)=>(
                                        <li key={index}>{topic}</li>
                                    ))}
                                </ul>
                            </td>
                            <td>
                                {i.isPublished ? (
                                    <span className='badge bg-success'>Published</span>
                                ):(
                                    <span className='badge bg-danger'>Draft</span>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
export default Courses1
