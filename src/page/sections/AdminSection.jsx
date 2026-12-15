import React, { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { transactions, userRows, products } from '../../datas';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import MoreHorizRoundedIcon from '@mui/icons-material/MoreHorizRounded';
import './adminSection.css';

const definitions = {
  '/analytics': { eyebrow:'INSIGHTS', title:'Analytics', description:'A closer look at how your workspace is performing.', stats:[['Visitors','24,892','+12.8%'],['Conversion rate','3.64%','+0.6%'],['Avg. order value','$86.40','+4.2%'],['Returning users','38.2%','+8.1%']] },
  '/sales': { eyebrow:'REVENUE', title:'Sales', description:'Review sales activity and keep an eye on revenue.', stats:[['Gross sales','$48,290','+14.2%'],['Net revenue','$42,610','+11.6%'],['Orders','562','+9.4%'],['Refunds','$1,240','-2.1%']] },
  '/reports': { eyebrow:'WORKSPACE', title:'Reports', description:'Your key business summaries, ready when you need them.', stats:[['Monthly summary','December','Updated today'],['Sales report','2026','12 months'],['Customer report','All time','5 records'],['Inventory report','Current','4 products']] },
  '/messages': { eyebrow:'INBOX', title:'Messages', description:'Keep customer conversations moving.', stats:[['All messages','128','+12 this week'],['Unread','4','Needs attention'],['Replied','96','75% of total'],['Avg. response','2h 18m','-18 min']] },
  '/feedback': { eyebrow:'CUSTOMER VOICE', title:'Feedback', description:'What customers are saying about their experience.', stats:[['Average rating','4.8 / 5','+0.2'],['Reviews','86','+16 this month'],['Positive','92%','+3.4%'],['Needs review','3','Open items']] },
  '/settings': { eyebrow:'PREFERENCES', title:'Settings', description:'Manage your workspace preferences and account details.', stats:[['Workspace','Erfan Admin','Personal'],['Account role','Administrator','Full access'],['Language','English','Current'],['Theme','Appearance','Use top bar toggle']] }
};

export default function AdminSection() {
  const { pathname } = useLocation();
  const page = definitions[pathname] || definitions['/analytics'];
  const [query, setQuery] = useState('');
  const [period, setPeriod] = useState('Last 30 days');
  const [read, setRead] = useState([]);
  const rows = useMemo(() => {
    if (pathname === '/transactions') return transactions.map(x => ({ id:x.id, name:x.customer, detail:x.date, amount:`$${x.amount}`, status:x.status }));
    if (pathname === '/messages') return [
      {id:1,name:'Mina Rahimi',detail:'Question about an order',amount:'10:42 AM',status:'Unread'},
      {id:2,name:'Daniel Smith',detail:'Thank you for the quick delivery',amount:'Yesterday',status:'Replied'},
      {id:3,name:'Sara Ahmadi',detail:'Request to update shipping address',amount:'Yesterday',status:'Unread'},
      {id:4,name:'Alex Morgan',detail:'Product availability inquiry',amount:'Dec 14',status:'Replied'}
    ];
    if (pathname === '/feedback') return [
      {id:1,name:'Mina Rahimi',detail:'Great service and fast delivery.',amount:'5.0',status:'Published'},
      {id:2,name:'Daniel Smith',detail:'Good quality, packaging could improve.',amount:'4.0',status:'Published'},
      {id:3,name:'Sara Ahmadi',detail:'Very happy with the purchase.',amount:'5.0',status:'Needs review'}
    ];
    if (pathname === '/reports') return [
      {id:1,name:'Sales performance',detail:'Revenue, orders and refunds',amount:'PDF',status:'Ready'},
      {id:2,name:'Customer overview',detail:'New and returning customers',amount:'CSV',status:'Ready'},
      {id:3,name:'Product inventory',detail:'Stock and product activity',amount:'XLSX',status:'Updated'}
    ];
    if (pathname === '/settings') return [
      {id:1,name:'Profile information',detail:'Name, email and profile photo',amount:'Account',status:'Manage'},
      {id:2,name:'Notifications',detail:'Email and in-app preferences',amount:'Alerts',status:'Manage'},
      {id:3,name:'Security',detail:'Password and sign-in options',amount:'Access',status:'Manage'}
    ];
    return [
      {id:1,name:'Website',detail:'Direct and organic traffic',amount:'12,480',status:'Growing'},
      {id:2,name:'Social media',detail:'Campaign and referral traffic',amount:'8,210',status:'Growing'},
      {id:3,name:'Email',detail:'Newsletter and campaign visits',amount:'4,202',status:'Stable'},
      {id:4,name:'Other sources',detail:'Other referral channels',amount:'1,840',status:'Stable'}
    ];
  }, [pathname]);
  const filtered = rows.filter(row => `${row.name} ${row.detail} ${row.status}`.toLowerCase().includes(query.toLowerCase()));
  const isTransactions = pathname === '/transactions';
  const isMessages = pathname === '/messages';
  const isSettings = pathname === '/settings';
  return <div className="adminSection">
    <div className="adminPageHeading"><div><span className="adminEyebrow">{page.eyebrow}</span><h1>{isTransactions ? 'Transactions' : page.title}</h1><p>{isTransactions ? 'A complete view of recent payments and order activity.' : page.description}</p></div>
      <select className="periodSelect" value={period} onChange={e=>setPeriod(e.target.value)}><option>Last 30 days</option><option>Last 7 days</option><option>This year</option><option>All time</option></select>
    </div>
    <div className="adminStatGrid">{(isTransactions ? [['Total transactions','4','This period'],['Approved','2','50% of total'],['Pending','1','Awaiting action'],['Declined','1','Needs attention']] : page.stats).map(([label,value,trend])=><article className="adminStat" key={label}><span>{label}</span><strong>{value}</strong><small>{trend}</small></article>)}</div>
    <section className="adminPanel">
      <div className="adminPanelHead"><div><h2>{isTransactions ? 'All transactions' : isMessages ? 'Recent conversations' : pathname === '/feedback' ? 'Customer reviews' : pathname === '/reports' ? 'Available reports' : isSettings ? 'Account preferences' : 'Traffic sources'}</h2><p>{isSettings ? 'Choose an area to update your workspace.' : 'A quick overview of your latest activity.'}</p></div>
        <button className="adminExport" onClick={()=>window.print()}><FileDownloadOutlinedIcon/> Export</button>
      </div>
      <div className="adminTools"><div className="adminSearch"><SearchRoundedIcon/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search records..." /></div><span>{filtered.length} records</span></div>
      <div className="adminTableWrap"><table className="adminTable"><thead><tr><th>{isTransactions?'Customer':isMessages?'Contact':isSettings?'Setting':'Name'}</th><th>Details</th><th>{isTransactions?'Amount':isMessages?'Received':isSettings?'Category':'Value'}</th><th>Status</th><th></th></tr></thead><tbody>
        {filtered.map(row=><tr key={row.id}><td><strong>{row.name}</strong></td><td className="adminDetail">{row.detail}</td><td>{row.amount}</td><td><span className={`adminStatus ${row.status.toLowerCase().replaceAll(' ','-')}`}>{row.status}</span></td><td><button className="adminMore" aria-label="More actions" onClick={()=>setRead(old=>old.includes(row.id)?old.filter(id=>id!==row.id):[...old,row.id])}><MoreHorizRoundedIcon/></button>{read.includes(row.id)&&<span className="adminActionNote">Selected</span>}</td></tr>)}
        {filtered.length===0&&<tr><td colSpan="5" className="adminEmpty">No matching records found.</td></tr>}
      </tbody></table></div>
    </section>
    <div className="adminFootnote">Showing sample workspace data. Connect your data source to display live activity.</div>
  </div>;
}
