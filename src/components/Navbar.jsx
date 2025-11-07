import { NavLink } from 'react-router-dom';

const link = ({ isActive }) =>
  (isActive
    ? { background:'#263040', padding:'8px 12px', borderRadius:10, color:'#fff', textDecoration:'none', marginLeft:8 }
    : { padding:'8px 12px', borderRadius:10, color:'#c7d1da', textDecoration:'none', marginLeft:8 }
  );

export default function Navbar() {
  return (
    <nav style={{ position:'sticky', top:0, backdropFilter:'blur(10px)', background:'rgba(0,0,0,0.25)', borderBottom:'1px solid #1f2633' }}>
      <div style={{ maxWidth:1000, margin:'0 auto', padding:12, display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <div style={{ height:24, width:24, borderRadius:6, background:'#00e5c2' }}/>
          <strong>BudgetBuddy</strong>
        </div>
        <div>
          <NavLink to="/dashboard" style={link}>Dashboard</NavLink>
          <NavLink to="/add-income" style={link}>Add Income</NavLink>
          <NavLink to="/add-expense" style={link}>Add Expense</NavLink>
          <NavLink to="/transactions" style={link}>Transactions</NavLink>
        </div>
      </div>
    </nav>
  );
}
