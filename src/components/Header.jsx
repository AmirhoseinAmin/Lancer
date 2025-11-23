import { Link, useNavigate } from "react-router-dom";


function Header() {
    const navigate = useNavigate();
    const name = localStorage.getItem('name');

    function handleLogout(e) {
        e.preventDefault();
        localStorage.removeItem('token');
        localStorage.removeItem('name');
        navigate('/');
    }



    return (
        <div className="header">
            <div className="header__profile-box">
                <img className="header__avatar" src="/profile.png" alt="User Avatar" />
                <p className="header__username">{name}</p>
            </div>

            <button className="header__logout-btn" onClick={handleLogout}>خروج</button>
        </div>
    )
}

export default Header;