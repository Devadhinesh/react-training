import React from 'react'

function Courses() {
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

            <h1 style={{textAlign: "center"}}>Course</h1>
            {courses.map((i) => (
                <div>
                    <p><b>Title:</b>{i.title}</p>
                    <p ><b>Name:</b>{i.instructor.name}</p>
                    <p ><b>Experience:</b>{i.instructor.experience}</p>
                    <p><b>Topic</b></p>
                    <ul>
                        {i.topics.map((topic, index) => (
                            <li key={index}>{topic}</li>
                        ))}
                    </ul>

                    {i.isPublished ? (
                        <span style={{ color: "white", padding: "2px", backgroundColor: "green", borderRadius: "5px" }}>Published</span>
                    ) : (
                        <span style={{ color: "white", padding: "2px", backgroundColor: "red", borderRadius: "5px" }}>Draft</span>
                    )}
                    <hr />
                </div>
            ))}
        </div>


    )
}
export default Courses