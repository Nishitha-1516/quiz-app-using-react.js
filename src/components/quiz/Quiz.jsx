import React, { useState, useRef } from 'react';
import './Quiz.css';
import { data } from '../../assets/data';

const Quiz = () => {
    const [index, setIndex] = useState(0); // Start at the first question
    const [question, setQuestion] = useState(data[index]);
    const [lock, setLock] = useState(false); // To lock options after an answer
    const [score, setScore] = useState(0);
    const [result, setResult] = useState(false); // To show results at the end

    const option1 = useRef(null);
    const option2 = useRef(null);
    const option3 = useRef(null);
    const option4 = useRef(null);

    const option_array = [option1, option2, option3, option4];

    const checkAnswer = (e, ans) => {
        if (!lock) { // Only run if options are not locked
            if (question.ans === ans) {
                e.target.classList.add('correct');
                setScore(prev => prev + 1);
            } else {
                e.target.classList.add('wrong');
                // Highlight the correct answer if the user is wrong
                option_array[question.ans - 1].current.classList.add('correct');
            }
            setLock(true); // Lock options
        }
    };

    const nextQuestion = () => {
        if (lock) {
            if (index === data.length - 1) {
                setResult(true); // End of quiz
                return;
            }
            const newIndex = index + 1;
            setIndex(newIndex);
            setQuestion(data[newIndex]);
            setLock(false);
            // Reset styles for the next question
            option_array.forEach(option => {
                option.current.classList.remove('wrong');
                option.current.classList.remove('correct');
            });
        }
    };

    const resetQuiz = () => {
        setIndex(0);
        setQuestion(data[0]);
        setScore(0);
        setLock(false);
        setResult(false);
    }

    if (result) {
        return (
            <div className='container'>
                <h2>You Scored {score} out of {data.length}</h2>
                <button onClick={resetQuiz}>Reset Quiz</button>
            </div>
        );
    }

    return (
        <div className='container'>
            <h1>Quiz</h1>
            <hr />
            <h2>{index + 1}. {question.question}</h2>
            <ul>
                {/* Pass the option NUMBER to checkAnswer */}
                <li ref={option1} onClick={(e) => { checkAnswer(e, 1) }}>{question.option1}</li>
                <li ref={option2} onClick={(e) => { checkAnswer(e, 2) }}>{question.option2}</li>
                <li ref={option3} onClick={(e) => { checkAnswer(e, 3) }}>{question.option3}</li>
                <li ref={option4} onClick={(e) => { checkAnswer(e, 4) }}>{question.option4}</li>
            </ul>
            <button onClick={nextQuestion}>Next</button>
            <div className='index'>{index + 1} of {data.length} questions</div>
        </div>
    );
};

export default Quiz;