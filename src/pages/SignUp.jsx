import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function SignUp() {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [username, setUsername] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');

    async function handleSignUp(e) {
        e.preventDefault();

        if (!name || !username || !phone || !password) {
            alert('لطفا تمام فیلدها را پر کنید');
            return;
        }

        try {
            const res = await axios.post('/api/Auth/Register', {
                name: name,
                username: username,
                phone: phone,
                password: password
            });

            if (res.data.statusCode !== 200) {
                const errorMessage = res.data?.message || 'خطا در ثبت نام';
                alert(errorMessage);
                return;
            }

            alert('ثبت نام با موفقیت انجام شد!');
            navigate('/login');

        } catch (error) {
            console.error('Signup failed:', error);
            alert('خطا در اتصال. لطفا اینترنت خود را بررسی کنید.');
        }
    }

    return (
        <div className="signup">
            <div className="signup__box">
                <p className="signup__header">ثبت نام</p>

                <form className="signup__form" onSubmit={handleSignUp}>

                    <input
                        className="signup__input"
                        type="text"
                        placeholder="نام و نام خانوادگی"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <input
                        className="signup__input"
                        type="text"
                        placeholder="نام کاربری"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />

                    <input
                        className="signup__input"
                        type="text"
                        placeholder="شماره تلفن"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                    />

                    <input
                        className="signup__input"
                        type="password"
                        placeholder="رمز عبور"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button type="submit" className="signup__btn">ثبت نام</button>
                </form>
            </div>
        </div>
    )
}

export default SignUp;