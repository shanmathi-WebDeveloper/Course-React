// import propTypes from "prop-types";
// import { useState,useEffect } from "react";
// // import HTML from "./assets/hero.png";
// const Course1 =  "HTML"

// function Course (props) {

// //     if(props.show ==true){
// //let purchased = false;

// const [Purchased, setPurchased] = useState(false);

// function BuyCourse(discount,e){
//     console.log(props.name,"Course is bought",discount,"% discount");
//     setPurchased(true);
//     console.log(e)
// }
// useEffect(()=>{
//     console.log("inside useEffect");
//     console.log(purchased);
// })

//     return (

//         props.name && <div className="card">
//             {/* <img src={HTML} alt="HTML Course" /> */}
//                <img src={props.image} alt="HTML Course" />
//             {/* <h3>{Course1}</h3> */}
//             <h3>{props.name}</h3>
//             <p>{props.price}</p>
//             <p>{props.ratings}</p>
//             <button onClick={(event)=> BuyCourse(20,event)}>Enroll Now</button>
//             <button onClick={() =>props.delete()}>Delete</button>
//             <p>{purchases ?"already" :"get now"}</p>
//         </div>

//     );
//  }

// // else {
// //     return(
// //         <div className="card">
// //             <h3>Course is not available</h3>
// //         </div>
// //     )
// // }
// // }

// Course.propTypes = {
//     name: propTypes.string,
//     price: propTypes.string,
//     image: propTypes.string,
//     ratings: propTypes.string,
//     show: propTypes.bool       
// }

// // Course.defaultProps = {
    
// //     name: "Default Course",
// //     price: "Props will have a default value",
// //     image: HTML,
// //     ratings: "3"
// // }

// export default Course;




import PropTypes from "prop-types";
import { useState, useEffect } from "react";

const Course1 = "HTML";

function Course(props) {

    const [Purchased, setPurchased] = useState(false);

    function BuyCourse(discount, e) {
        console.log(
            props.name,
            "Course is bought",
            discount,
            "% discount"
        );

        setPurchased(true);
        console.log(e);
    }

    useEffect(() => {
        console.log("inside useEffect");
        console.log(Purchased);
    }, [Purchased]);

    return (
        props.name && (
            <div className="card">

                <img src={props.image} alt="HTML Course" />

                <h3>{props.name}</h3>

                <p>{props.price}</p>

                <p>{props.ratings}</p>

                <button onClick={(event) => BuyCourse(20, event)}>
                    Enroll Now
                </button>

                <button onClick={() => props.delete(props.id)}>
                    Delete
                </button>

                <p>{Purchased ? "already" : "get now"}</p>

            </div>
        )
    );
}

Course.propTypes = {
    id: PropTypes.number,
    name: PropTypes.string,
    price: PropTypes.number,
    image: PropTypes.string,
    ratings: PropTypes.string,
    show: PropTypes.bool,
    delete: PropTypes.func
};

export default Course;
