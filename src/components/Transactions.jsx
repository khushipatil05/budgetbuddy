export default function Transactions({ tx, deleteTransaction }) {
  return (
    <div style={{maxWidth:900,margin:'24px auto',padding:'0 12px'}}>
      <h2>All Transactions</h2>
      <div style={{marginTop:12,background:'#151a22',border:'1px solid #222b38',borderRadius:16,overflow:'hidden'}}>
        <Row head />
        {tx.map(t => <Row key={t.id} t={t} onDelete={()=>deleteTransaction(t.id)} />)}
      </div>
    </div>
  );
}

function Row({head=false, t, onDelete}) {
  const style = {display:'grid',gridTemplateColumns:'120px 1fr 180px 120px',gap:8,padding:'10px 12px',borderTop:'1px solid #1f2633',alignItems:'center'};
  if (head) {
    return (
      <div style={{...style, background:'#10151b', color:'#9fb1c1', borderTop:'none', fontSize:13}}>
        <div>Type</div><div>Category</div><div>Amount</div><div>Action</div>
      </div>
    );
  }
  return (
    <div style={style}>
      <div style={{color:t.type==='income'?'#00e5c2':'#ff6a3d'}}>{t.type}</div>
      <div>{t.category}</div>
      <div>₹ {t.amount}</div>
      <button onClick={onDelete} style={{padding:'6px 10px',borderRadius:8,border:'1px solid #2a3342',background:'#1b2432',color:'#e6edf3',cursor:'pointer'}}>Delete</button>
    </div>
  );
}
