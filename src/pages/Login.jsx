import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    async function handleLogin(e) {
        e.preventDefault();

        if (!username || !password) {
            alert('لطفا نام کاربری و رمز عبور را وارد کنید');
            return;
        }

        try {
            const res = await axios.post('/api/Auth/Login', {
                username: username,
                password: password
            });

            if (res.data.statusCode !== 200) {
                const errorMessage = res.data?.message || 'خطا در برقراری ارتباط با سرور';
                alert(errorMessage);
                return;
            }

            const data = res.data.data;

            if (data.token) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('name', data.name);
                navigate('/home');
            } else {
                alert('پاسخ نامعتبر از سرور دریافت شد');
            }

        } catch (error) {
            console.error('Login failed:', error);
            alert('خطا در اتصال. لطفا اینترنت خود را بررسی کنید.');
        }
    }

    return (
        <div className="login">
            <div className="login__box">
                <p className="login__header">ورود</p>

                <form className="login__form" onSubmit={handleLogin}>
                    <input
                        className="login__input"
                        type="text"
                        placeholder="نام کاربری"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <input
                        className="login__input"
                        type="password"
                        placeholder="رمز عبور"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button type="submit" className="login__btn">ورود</button>
                </form>

                <Link to='/signup' className="login__signup">ثبت نام</Link>
            </div>
        </div>
    )
}

export default Login;