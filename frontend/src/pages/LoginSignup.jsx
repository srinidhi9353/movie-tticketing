import React, {useState} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function LoginSignup(){
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [name,setName] = useState('');
  const [isLogin,setIsLogin] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validateForm = () => {
    if (!email || !password) {
      setError('Please fill in all fields');
      return false;
    }
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      return false;
    }
    
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return false;
    }
    
    if (!isLogin && !name) {
      setError('Please enter your name');
      return false;
    }
    
    return true;
  };

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    try{
      const url = 'http://localhost:5000/api/users/' + (isLogin ? 'login' : 'register');
      const res = await axios.post(url, isLogin ? { email, password } : { name, email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/');
    }catch(e){
      const errorMsg = e.response?.data?.message || e.message || 'An error occurred';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">{isLogin ? 'Login' : 'Create account'}</h2>
      {error && <div className="bg-red-500/20 text-red-300 p-2 rounded mb-3">{error}</div>}
      <form onSubmit={submit} className="flex flex-col gap-3">
        {!isLogin && (
          <input 
            placeholder="Name" 
            value={name} 
            onChange={e=>setName(e.target.value)} 
            className="p-2 rounded bg-white/5 border border-white/10 focus:border-orange-500 outline-none transition"
          />
        )}
        <input 
          placeholder="Email" 
          value={email} 
          onChange={e=>setEmail(e.target.value)} 
          className="p-2 rounded bg-white/5 border border-white/10 focus:border-orange-500 outline-none transition"
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={e=>setPassword(e.target.value)} 
          className="p-2 rounded bg-white/5 border border-white/10 focus:border-orange-500 outline-none transition"
        />
        <button 
          type="submit" 
          disabled={loading}
          className={`bms-btn ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
        >
          {loading ? 'Processing...' : (isLogin ? 'Login' : 'Sign up')}
        </button>
      </form>
      <div className="mt-3 text-sm">
        <button 
          onClick={()=>{setIsLogin(!isLogin); setError('');}} 
          className="underline hover:text-orange-400 transition"
        >
          {isLogin ? 'Create an account' : 'Already have an account? Login'}
        </button>
      </div>
    </div>
  );
}