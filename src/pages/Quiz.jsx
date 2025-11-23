import { useEffect, useState } from "react";
import Header from "../components/Header";
import axios from "axios";
import { useParams } from "react-router-dom";
import QuizPage from "./QuizPage";

function Quiz() {
    const { lessonId } = useParams()
    const [data, setData] = useState(null)
    const [questionItem, setQuestionItem] = useState(null)
    const [isFinished, setIsFinished] = useState(false)



    const handleNextPageFromChild = (answer) => {
        const index = data.findIndex((item) => item.id === questionItem.id);

        if (index === data.length - 2) {
            setIsFinished(true);
        }

        if (index !== data.length - 1) {
            setQuestionItem(data[index + 1]);
        } else {
            alert('آزمون به پایان رسید');
        }

        console.log(answer);

    }

    useEffect(() => {
        async function getData() {
            try {
                const res = await axios.get(`/api/Exercise/GetExerciseList/${lessonId}`,
                    { headers: { token: localStorage.getItem('token') } }
                )
                setData(res.data.data)
                setQuestionItem(res.data.data[0])

            } catch (error) {
                console.error('Signup failed:', error);
                alert('خطا در اتصال. لطفا اینترنت خود را بررسی کنید.');
            }
        }
        getData()
    }, [lessonId]);


    return (
        <div className="quiz">
            <Header />
            {data ?
                <div className="quiz__content">
                    <QuizPage questionItem={questionItem} handleClickParent={handleNextPageFromChild} finished={isFinished} />
                </div>
                : ''}
        </div>
    )
}

export default Quiz;