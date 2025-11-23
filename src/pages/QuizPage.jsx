/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from "react";

function QuizPage({ questionItem, handleClickParent, finished }) {
    const [selectedIndex, setSelectedIndex] = useState(null);
    const [answers, setAnswers] = useState(null);

    console.log(finished);


    const clickCheck = () => {
        handleClickParent(selectedIndex);
    }


    useEffect(() => {
        if (!questionItem) return;

        const answerTemplate = [
            { text: questionItem.choice_1, isCorrect: true },
            { text: questionItem.choice_2, isCorrect: false },
            { text: questionItem.choice_3, isCorrect: false },
            { text: questionItem.choice_4, isCorrect: false },
        ].sort(() => Math.random() - 0.5);

        setAnswers(answerTemplate);

        setSelectedIndex(null);
    }, [questionItem]);

    return (
        <>
            {(questionItem && answers) && (
                <div className="quiz-page">
                    <p className="quiz-page__question">{questionItem.question_text}</p>
                    <ul className="quiz-page__answers">
                        {answers.map((ans, index) => {
                            let className = "quiz-page__answer";

                            if (selectedIndex === index) {
                                if (ans.isCorrect) {
                                    className += " green";
                                } else {
                                    className += " red";
                                }
                            }

                            if (selectedIndex !== null && ans.isCorrect && selectedIndex !== index) {
                                className += " green";
                            }

                            return (
                                <li
                                    key={index}
                                    className={className}
                                    onClick={() => selectedIndex === null && setSelectedIndex(index)}
                                >
                                    {ans.text}
                                </li>
                            );
                        })}
                    </ul>
                    <button className="quiz-page__btn-check" onClick={clickCheck}>
                        {finished ? 'اتمام آزمون' : 'بعدی'}
                    </button>
                </div>
            )}
        </>
    );
}

export default QuizPage;

