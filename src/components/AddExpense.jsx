import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AddExpense({ addTransaction }) {
  const n = useNavigate();
  const [category,setCategory]=useState('Food');
  const [amount,setAmount]=useState('');

  const submit = (e)=>{
    e.preventDefault();
    addTransaction({ type:'expense', category, amount:Number(amount||0) });
    n('/transactions');
  };

  return (
    <Form title="Add Expense" category={category} setCategory={setCategory} amount={amount} setAmount={setAmount} onSubmit={submit} />
  );
}

function Form({title,category,setCategory,amount,setAmount,onSubmit}) {
  return (
    <div style={{maxWidth:520,margin:'24px auto',background:'#151a22',border:'1px solid #222b38',borderRadius:16,padding:24}}>
      <h2>{title}</h2>
      <form onSubmit={onSubmit} style={{display:'grid',gap:12,marginTop:12}}>
        <input value={category} onChange={(e)=>setCategory(e.target.value)} style={input} placeholder="Category"/>
        <input type="number" value={amount} onChange={(e)=>setAmount(e.target.value)} style={input} placeholder="Amount (₹)"/>
        <button style={btn}>Save</button>
      </form>
    </div>
  );
}
const input = {width:'100%',padding:'10px 12px',borderRadius:10,border:'1px solid #2b3647',background:'#0f131a',color:'#e6edf3'};
const btn = {padding:'10px 14px',borderRadius:10,background:'#ff6a3d',color:'#0f0f0f',border:'none',cursor:'pointer'};
