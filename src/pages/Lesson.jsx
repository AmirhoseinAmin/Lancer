import axios from "axios";
import Header from "../components/Header";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import useNotificationStore from "../services/notificationContext";

function Lesson() {
    const { lessonId } = useParams()
    const [data, setData] = useState(null)
    const [isVideoFinished, setIsVideoFinished] = useState(false)
    const notification = useNotificationStore((state) => state.setNotifications);

    useEffect(() => {
        async function getData() {
            try {
                const res = await axios.get(`/api/Lesson/GetLessonById/${lessonId}`,
                    { headers: { token: localStorage.getItem('token') } }
                )


                setData(res.data.data)
            }
            catch (error) {
                console.error(error);
                alert('خطا در برقراری ارتباط با سرور');
            }
        }

        getData()
    }, [lessonId])


    function handlePlay() {
        axios.post('/api/UserLessonVideo/CreateOrUpdate',
            { lesson_id: lessonId, },
            { headers: { token: localStorage.getItem('token') } }
        )

        setIsVideoFinished(true)
    }

    return (
        <div className="lesson-page">
            <Header />
            {data ? <>
                <div className="lesson-page__lesson-video">
                    <video controls onEnded={handlePlay}>
                        <source src={data.videos[0].video_url} type="video/mp4" />
                    </video>
                </div>
                <div className="lesson-page__lesson-questions">
                    {isVideoFinished &&
                        <>
                            <Link to={`/quiz/${lessonId}`} className="lesson-page__btn-start">شروع آزمون</Link>
                            <p className="lesson-page__exercise">تعداد سوالات : {data.exercises_count}</p>
                        </>
                    }
                </div>
            </> : ''
            }
        </div >
    );
}

export default Lesson;