import React from 'react'
import Header from '../../Components/Header/Header'
import Footer from '../../Components/Footer/Footer'
import { Link } from 'react-router-dom'
import quizstartimg from "../../assets/images/suitedbest.png";
function QuizStart() {
    return (
        <div>
            <Header />
            <section className='quizstartsec'>
                <div className='quizLetsStart'>
                    <h2>lets find a test best <br />
                        suited for you</h2>
                    <Link to="/quiz">Start Quiz</Link>
                    <div className='imgquiz'>    <img src={quizstartimg} alt="" className="" /> </div>
                </div>
            </section>
            <Footer />
        </div>
    )
}

export default QuizStart
