// import { useState, useEffect } from "react";
// import html from "./assets/hero.png";
// import css from './assets/react.svg';
// import js from './assets/vite.svg';
// import Course from "./Course";

// function CourseList (){
//     const [courses, setCourses] = useState (null);

//     const [Dummy, setDummy]= useState([1,2,3,4,5,6,7,8,9,10]); //example Question 

//     const [dum, setDum] = useState(true);

//     const[error, setError] = useState(null);

//     useEffect(()=>{
//         console.log("useEffect is called");
//         console.log(dum);

//         fetch("http://localhost:3000/courses")
//         .then(response => {
//             if(!response.ok){
//                 throw new Error("Something went wrong");
//             }
//             console.log("response is",response)
//             return response.json();
//         })
//         .then(data=> setCourses(data))
//         .catch(error => {
//             console.log(error.message); 
//             setError(error.message)
//         });
//     },[]);



//     function handleDelete(id){
//         const updatedCourses = courses.filter((course) => course.id !== id);
//         setCourses(updatedCourses);
//     } 
//     //sorting
//     courses.sort((a, b) => b.price - a.price);   //Sorting to display the courses in descending order of price big to small

//     courses.sort((x,y)=> y.ratings - x.ratings);  //Sorting to display the courses in descending order of ratings big to small

//     //filtering 
//     //const filteredCourses = courses.filter((course) => course.price <= 150);  //Filtering to display the courses with prices less than or equal to 150

//     if(!courses){
//         return ( 
//             <>
//             <p>{error}   </p>
//             </>
//         )
//     }
//     const courseList = courses.map((course ) => 
//     <Course key={course.id} name={course.name} price={course.price} image={course.image} ratings={course.ratings} delete={handleDelete}  id={course.id}/>);

//     return (
//         <>
//         {courseList}
//         <button onClick={()=> {setDum(false)}}>Dummy button</button>
//         </>


//     );

// }
// export default CourseList;




import { useState, useEffect } from "react";
import Course from "./Course";
import useFetch from "./useFetch";


function CourseList() {
    const { courses, error, setCourses } = useFetch("http://localhost:3000/courses");

    // const [courses, setCourses] = useState([]);
    // const [Dummy, setDummy] = useState([1,2,3,4,5,6,7,8,9,10]);
    // const [dum, setDum] = useState(true);
    // const [error, setError] = useState(null);

    // useEffect(() => {

    //     console.log("useEffect is called");
    //     console.log(dum);
    //     setTimeout(() => {

    //     fetch("http://localhost:3000/courses")
    //         .then(response => {
    //             if (!response.ok) {
    //                 throw new Error("Something went wrong");
    //             }

    //             console.log("response is", response);
    //             return response.json();
    //         })

    //         .then(data => setCourses(data))

    //         .catch(error => {
    //             console.log(error.message);
    //             setError(error.message);
    //         });
    //         },1000);

    // }, []);

    function handleDelete(id) {
        const updatedCourses = courses.filter(
            (course) => course.id !== id
        );

        setCourses(updatedCourses);
    }

    // Sorting by price
    const sortedCourses = [...courses].sort(
        (a, b) => b.price - a.price
    );

    // Sorting by ratings
    const sortedByRatings = [...sortedCourses].sort(
        (x, y) => Number(y.ratings) - Number(x.ratings)
    );

    // Filtering
    // const filteredCourses = courses.filter(
    //     (course) => course.price <= 150
    // );

    if (!courses) {
        return
        (
            <>
            
            {error && <p>{error}</p>}
            </>
        )
    }

    if (!courses.length) {
        
        return (
            <div>
                <img src="D:\learnings\REACT LEARNING 3\REACT_APP\data\assets\load.png"/>
                <p>Loading courses...</p>
            </div>
        )
    }

    const courseList = sortedByRatings.map((course) =>
        <Course
            key={course.id}
            name={course.name}
            price={course.price}
            image={course.image}
            ratings={course.ratings}
            delete={handleDelete}
            id={course.id}
        />
    );

    return (
        <>
            {courseList}

            <button onClick={() => { setDum(false); }}>
                Dummy button
            </button>
        </>
    );
}

export default CourseList;
