export default function Dashboard({ user, tx }) {
  const income = tx.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0);
  const expense = tx.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0);
  const current = (user.initialBalance||0)+income-expense;

  return (
    <div style={{maxWidth:1000,margin:'24px auto',padding:'0 12px'}}>
      <h2>Hi, {user.name || 'User'} 👋</h2>
      <p style={{color:'#9fb1c1'}}>Quick snapshot</p>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:12,marginTop:12}}>
        <Card title="Income" value={format(currentFormat(income))} />
        <Card title="Expense" value={format(currentFormat(expense))} />
        <Card title="Current" value={format(currentFormat(current))} />
      </div>
    </div>
  );
}
const format = (n) => new Intl.NumberFormat('en-IN', { style:'currency', currency:'INR' }).format(n);
const currentFormat = (n)=>Number(n||0);
function Card({title,value}) {
  return (
    <div style={{background:'#151a22',border:'1px solid #222b38',borderRadius:16,padding:16}}>
      <div style={{color:'#9fb1c1',fontSize:12}}>{title}</div>
      <div style={{fontSize:22,fontWeight:600}}>{value}</div>
    </div>
  );
}
