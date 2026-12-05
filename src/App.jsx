import './App.css';
import Course from './Course';
import CourseList from './CourseList';

// import html from './assets/hero.png';
// import css from './assets/react.svg';
// import js from './assets/vite.svg';

function App() {
    return (
        <>
            {/* <Course name="HTML" price="$80" image={html} ratings="3.8" show={true}/>

            <Course name="CSS" price="$100" image={css} ratings="3.9" show={true} />

            <Course name="JS" price="$150" image={js} ratings="4" show={true} login={true}/> */}

            <CourseList />  
        </>
    );
}

export default App;