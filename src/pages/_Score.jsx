import Header from "../components/Header";


function Score() {
    return (
        <div className="score">
            <Header />
            <div className="score__content">
                <p className="score__text">آفرین</p>
                <p className="score__xp">80</p>
            </div>
        </div>
    )
}

export default Score;