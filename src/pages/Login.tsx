
import styles from './Login.module.css';
import React, { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const [signUpMode, setSignUpMode] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [registerError, setRegisterError] = useState('');
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (localStorage.getItem('isAuthenticated')) {
      navigate('/');
    }
  }, [navigate]);

  // FontAwesome CDN
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
    document.head.appendChild(link);
    return () => { document.head.removeChild(link); };
  }, []);

  // Panel animation
  useEffect(() => {
    if (containerRef.current) {
      if (signUpMode) containerRef.current.classList.add(styles['sign-up-mode']);
      else containerRef.current.classList.remove(styles['sign-up-mode']);
    }
  }, [signUpMode]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      if (res.ok) {
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('username', username);
        navigate('/');
      } else {
        const data = await res.json();
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('Network error');
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegisterError('');
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, email })
      });
      if (res.ok) {
        setSignUpMode(false);
      } else {
        const data = await res.json();
        setRegisterError(data.message || 'Registration failed');
      }
    } catch (err) {
      setRegisterError('Network error');
    }
  };

  return (
    <div className={styles.container} ref={containerRef}>
      <div className={styles['forms-container']}>
        <div className={styles['signin-signup']}>
          {/* Sign In Form */}
          <form className={`${styles['sign-in-form']} sign-in-form`} onSubmit={handleLogin} autoComplete="on">
            <h2 className={styles.title}>Sign in</h2>
            {error && <div style={{ color: 'red', marginBottom: 8 }}>{error}</div>}
            <div className={styles['input-field']}>
              <i className="fas fa-user"></i>
              <input type="text" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} required />
            </div>
            <div className={styles['input-field']}>
              <i className="fas fa-lock"></i>
              <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
            <input type="submit" value="Login" className={`${styles.btn} btn solid`} />
            <p className={styles['social-text']}>Or Sign in with social platforms</p>
            <div className={styles['social-media']}>
              <a href="#" className={styles['social-icon']}><i className="fab fa-facebook-f"></i></a>
              <a href="#" className={styles['social-icon']}><i className="fab fa-twitter"></i></a>
              <a href="#" className={styles['social-icon']}><i className="fab fa-google"></i></a>
              <a href="#" className={styles['social-icon']}><i className="fab fa-linkedin-in"></i></a>
            </div>
          </form>
          {/* Sign Up Form */}
          <form className={`${styles['sign-up-form']} sign-up-form`} onSubmit={handleRegister} autoComplete="on">
            <h2 className={styles.title}>Sign up</h2>
            {registerError && <div style={{ color: 'red', marginBottom: 8 }}>{registerError}</div>}
            <div className={styles['input-field']}>
              <i className="fas fa-user"></i>
              <input type="text" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} required />
            </div>
            <div className={styles['input-field']}>
              <i className="fas fa-envelope"></i>
              <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div className={styles['input-field']}>
              <i className="fas fa-lock"></i>
              <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
            <input type="submit" className={`${styles.btn} btn`} value="Sign up" />
            <p className={styles['social-text']}>Or Sign up with social platforms</p>
            <div className={styles['social-media']}>
              <a href="#" className={styles['social-icon']}><i className="fab fa-facebook-f"></i></a>
              <a href="#" className={styles['social-icon']}><i className="fab fa-twitter"></i></a>
              <a href="#" className={styles['social-icon']}><i className="fab fa-google"></i></a>
              <a href="#" className={styles['social-icon']}><i className="fab fa-linkedin-in"></i></a>
            </div>
          </form>
        </div>
      </div>
      {/* Panels */}
      <div className={styles['panels-container']}>
        <div className={`${styles.panel} ${styles['left-panel']}`}>
          <div className={styles.content}>
            <h3>New here ?</h3>
            <p>Sign up to get started with BETA RESOURCE REGISTER!</p>
            <button className={`${styles.btn} ${styles.transparent}`} id="sign-up-btn" type="button" onClick={() => setSignUpMode(true)}>
              Sign up
            </button>
          </div>
          <img src="/log.svg" className={styles.image} alt="log" />
        </div>
        <div className={`${styles.panel} ${styles['right-panel']}`}>
          <div className={styles.content}>
            <h3>One of us ?</h3>
            <p>Already have an account? Sign in to continue.</p>
            <button className={`${styles.btn} ${styles.transparent}`} id="sign-in-btn" type="button" onClick={() => setSignUpMode(false)}>
              Sign in
            </button>
          </div>
          <img src="/register.svg" className={styles.image} alt="register" />
        </div>
      </div>
    </div>
  );
};

export default Login;
