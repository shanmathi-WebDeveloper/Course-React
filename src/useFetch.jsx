import { useState, useEffect } from "react";
const useFetch = (url) => {

    const [courses, setCourses] = useState([]);    
    const [dum, setDum] = useState(true);
    const [error, setError] = useState(null);


    useEffect(() => {

    setTimeout(() => {

        fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Something went wrong");
                }

                console.log("response is", response);
                return response.json();
            })

            .then(data => setCourses(data))

            .catch(error => {
                console.log(error.message);
                setError(error.message);
            });
            },1000);

    }, []);
    return { courses, error, setCourses };
}
export default useFetch;
