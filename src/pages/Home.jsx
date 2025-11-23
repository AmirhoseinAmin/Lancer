import { useEffect, useState } from "react";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import Header from "../components/Header";
import { Link } from "react-router-dom";
import axios from "axios";


function Home() {
    const [hoverId, setHoverId] = useState(null);
    const [unit, setUnit] = useState(null);

    //TODO : Get all of course list
    useEffect(() => {
        async function getUnit() {
            try {
                const res = await axios.get('/api/Course/GetUnitListByCourseId/1');

                if (res.data.statusCode !== 200) {
                    const errorMessage = res.data?.message || 'خطا در برقراری ارتباط با سرور';
                    alert(errorMessage);
                    return;
                }

                setUnit(res.data.data[0]);

            } catch (error) {
                console.error(error);
                alert('خطا در برقراری ارتباط با سرور');
            }
        }

        getUnit();
    }, []);



    return (
        <div className="home">
            <Header />
            {unit && <div className="home__content">
                <span className="home__title">{unit.title}</span>

                <div className="home__boxes">
                    <div className="home__lesson-box">
                        {unit?.lessons?.map(lesson => (
                            <Link
                                to={`/lesson/${lesson.id}`}
                                key={lesson.id}
                                className={`home__lesson ${lesson.finished ? 'home__lesson--finished' : ''}`}
                                onMouseEnter={() => setHoverId(lesson.id)}
                                onMouseLeave={() => setHoverId(null)}
                            >
                                <img className="home__lesson-img" src='/book.svg' alt={`Lesson ${lesson.id}`} />
                            </Link>
                        ))}
                    </div>

                    <div className="home__animation-box">
                        <DotLottieReact
                            className={`home__animation ${hoverId ? `home__animation-${hoverId}` : ''}`}
                            src="https://lottie.host/8e1e8447-6a84-462c-b273-d3188019586d/IG6GIuKShV.lottie"
                            loop
                            autoplay
                            style={{ width: '100%', height: 'auto', maxWidth: '1200px' }}
                        />
                    </div>
                </div>
            </div>}
        </div>
    )
}

export default Home;