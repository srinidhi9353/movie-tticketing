import React, {useState} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function LoginSignup(){
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [name,setName] = useState('');
  const [isLogin,setIsLogin] = useState(true);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try{
      const url = 'http://localhost:5000/api/users/' + (isLogin ? 'login' : 'register');
      const res = await axios.post(url, isLogin ? { email, password } : { name, email, password });
      localStorage.setItem('token', res.data.token);
      alert('Success');
      navigate('/');
    }catch(e){
      alert('Error: ' + (e.response?.data?.message || e.message));
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">{isLogin ? 'Login' : 'Create account'}</h2>
      <form onSubmit={submit} className="flex flex-col gap-3">
        {!isLogin && <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} className="p-2 rounded bg-white/5" />}
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} className="p-2 rounded bg-white/5" />
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} className="p-2 rounded bg-white/5" />
        <button className="bms-btn">{isLogin ? 'Login' : 'Sign up'}</button>
      </form>
      <div className="mt-3 text-sm">
        <button onClick={()=>setIsLogin(!isLogin)} className="underline">{isLogin ? 'Create an account' : 'Already have an account? Login'}</button>
      </div>
    </div>
  );
}
