import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Onboarding({ setUser }) {
  const n = useNavigate();
  const [name, setName] = useState('');
  const [initialBalance, setInitialBalance] = useState('');

  const submit = (e) => {
    e.preventDefault();
    setUser({ name: name.trim(), initialBalance: Number(initialBalance||0) });
    n('/dashboard');
  };

  return (
    <div style={{maxWidth:520,margin:'40px auto',background:'#151a22',border:'1px solid #222b38',borderRadius:16,padding:24}}>
      <h2>Welcome</h2>
      <p style={{color:'#9fb1c1'}}>Set up your account in INR</p>
      <form onSubmit={submit} style={{display:'grid',gap:12,marginTop:12}}>
        <div>
          <label>Name</label>
          <input value={name} onChange={(e)=>setName(e.target.value)} style={inputStyle} placeholder="Diya"/>
        </div>
        <div>
          <label>Initial Balance (₹)</label>
          <input type="number" value={initialBalance} onChange={(e)=>setInitialBalance(e.target.value)} style={inputStyle} placeholder="5000"/>
        </div>
        <button style={btnPrimary}>Continue</button>
      </form>
    </div>
  );
}

const inputStyle = {width:'100%',padding:'10px 12px',borderRadius:10,border:'1px solid #2b3647',background:'#0f131a',color:'#e6edf3'};
const btnPrimary = {padding:'10px 14px',borderRadius:10,background:'#00e5c2',color:'#051311',border:'none',cursor:'pointer'};
