import React, { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { transactions } from '../../datas';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import MoreHorizRoundedIcon from '@mui/icons-material/MoreHorizRounded';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import './adminSection.css';

const pageContent = {
  '/analytics': { eyebrow:'PERFORMANCE', title:'Analytics', description:'Understand what is happening across your store.', stats:[['Visitors','24,892','+12.8% vs. previous period'],['Conversion rate','3.64%','+0.6% vs. previous period'],['Avg. order value','$86.40','+4.2% vs. previous period'],['Returning visitors','38.2%','+8.1% vs. previous period']], heading:'Traffic overview', note:'Visits by acquisition channel', rows:[{id:1,name:'Organic search',detail:'Search engines',amount:'12,480',status:'Growing'},{id:2,name:'Direct',detail:'Typed URL and bookmarks',amount:'6,210',status:'Stable'},{id:3,name:'Social',detail:'Social networks and referrals',amount:'4,202',status:'Growing'},{id:4,name:'Email campaigns',detail:'Newsletter traffic',amount:'2,000',status:'Stable'}] },
  '/sales': { eyebrow:'REVENUE', title:'Sales', description:'Track orders, revenue and the products driving results.', stats:[['Gross sales','$48,290','+14.2% this period'],['Net revenue','$42,610','+11.6% this period'],['Orders','562','+9.4% this period'],['Refunds','$1,240','-2.1% this period']], heading:'Sales by channel', note:'Revenue breakdown', rows:[{id:1,name:'Online store',detail:'Website checkout',amount:'$28,450',status:'Growing'},{id:2,name:'Mobile app',detail:'In-app purchases',amount:'$12,840',status:'Growing'},{id:3,name:'Marketplace',detail:'Partner referrals',amount:'$5,600',status:'Stable'},{id:4,name:'Other',detail:'Manual and assisted orders',amount:'$1,400',status:'Stable'}] },
  '/reports': { eyebrow:'YOUR DATA', title:'Reports', description:'Find a useful summary and export it for your records.', stats:[['Sales report','Monthly','Updated today'],['Customer report','Overview','Updated today'],['Inventory report','Current','4 products'],['Export history','12 files','This month']], heading:'Available reports', note:'Choose a report to download', rows:[{id:1,name:'Sales performance',detail:'Revenue, orders and refunds',amount:'CSV',status:'Ready'},{id:2,name:'Customer overview',detail:'New and returning customers',amount:'CSV',status:'Ready'},{id:3,name:'Product inventory',detail:'Products and current pricing',amount:'CSV',status:'Ready'}] },
  '/messages': { eyebrow:'CUSTOMER CARE', title:'Messages', description:'Keep conversations organised and follow up with customers.', stats:[['All messages','128','+12 this week'],['Unread','4','Awaiting a reply'],['Replied','96','75% of total'],['Avg. response','2h 18m','18 min faster']], heading:'Recent conversations', note:'Use the action to mark a conversation read or unread', rows:[{id:1,name:'Mina Rahimi',detail:'Question about an order',amount:'10:42 AM',status:'Unread'},{id:2,name:'Daniel Smith',detail:'Thank you for the quick delivery',amount:'Yesterday',status:'Replied'},{id:3,name:'Sara Ahmadi',detail:'Request to update shipping address',amount:'Yesterday',status:'Unread'},{id:4,name:'Alex Morgan',detail:'Product availability inquiry',amount:'Dec 14',status:'Replied'}] },
  '/feedback': { eyebrow:'CUSTOMER VOICE', title:'Feedback', description:'Review customer comments and keep track of follow-ups.', stats:[['Average rating','4.8 / 5','+0.2 this month'],['Reviews','86','+16 this month'],['Positive','92%','+3.4% this month'],['Needs review','3','Open items']], heading:'Customer reviews', note:'Publish or flag a review from its action menu', rows:[{id:1,name:'Mina Rahimi',detail:'Great service and fast delivery.',amount:'5.0 / 5',status:'Published'},{id:2,name:'Daniel Smith',detail:'Good quality, packaging could improve.',amount:'4.0 / 5',status:'Published'},{id:3,name:'Sara Ahmadi',detail:'Very happy with the purchase.',amount:'5.0 / 5',status:'Needs review'}] },
  '/settings': { eyebrow:'WORKSPACE', title:'Settings', description:'Manage the preferences and details for this dashboard.', stats:[['Workspace','Erfan Admin','Personal workspace'],['Role','Administrator','Full access'],['Language','English','Current language'],['Appearance','System','Can be changed below']], heading:'Workspace preferences', note:'Open a section to see its available settings', rows:[{id:1,name:'Profile information',detail:'Name, email and profile photo',amount:'Account',status:'Manage'},{id:2,name:'Notifications',detail:'Email and in-app preferences',amount:'Alerts',status:'Manage'},{id:3,name:'Security',detail:'Password and sign-in options',amount:'Access',status:'Manage'},{id:4,name:'Appearance',detail:'Choose a comfortable display theme',amount:'Display',status:'Manage'}] }
};

function downloadCsv(rows, filename) {
  const csv = ['Name,Details,Value,Status', ...rows.map(row => [row.name,row.detail,row.amount,row.status].map(value => '"' + String(value).replaceAll('"','""') + '"').join(','))].join('\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF' + csv], {type:'text/csv;charset=utf-8;'}));
  const link = document.createElement('a'); link.href=url; link.download=filename; link.click(); URL.revokeObjectURL(url);
}

export default function AdminSection() {
  const { pathname } = useLocation();
  const page = pageContent[pathname] || pageContent['/analytics'];
  const [query,setQuery] = useState('');
  const [period,setPeriod] = useState('Last 30 days');
  const [expanded,setExpanded] = useState(null);
  const [rowsState,setRowsState] = useState(null);
  useEffect(() => { setRowsState(null); setExpanded(null); setQuery(''); }, [pathname]);
  const rows = useMemo(() => pathname === '/transactions' ? transactions.map(item => ({id:item.id,name:item.customer,detail:item.date,amount:'$'+item.amount,status:item.status})) : page.rows, [pathname,page.rows]);
  const currentRows = rowsState || rows;
  const filtered = currentRows.filter(row => `${row.name} ${row.detail} ${row.status}`.toLowerCase().includes(query.toLowerCase()));
  const title = pathname === '/transactions' ? 'Transactions' : page.title;
  const heading = pathname === '/transactions' ? 'All transactions' : page.heading;
  const note = pathname === '/transactions' ? 'A record of recent payment activity' : page.note;

  const handleAction = row => {
    if (pathname === '/messages') setRowsState(currentRows.map(item => item.id === row.id ? {...item,status:item.status === 'Unread' ? 'Replied' : 'Unread'} : item));
    else if (pathname === '/feedback') setRowsState(currentRows.map(item => item.id === row.id ? {...item,status:item.status === 'Needs review' ? 'Published' : 'Needs review'} : item));
    else setExpanded(expanded === row.id ? null : row.id);
  };

  return <main className="adminSection">
    <header className="adminPageHeading"><div><span className="adminEyebrow">{page.eyebrow}</span><h1>{title}</h1><p>{pathname === '/transactions' ? 'A clear overview of recent payments and order activity.' : page.description}</p></div><label className="adminPeriodLabel"><span>Period</span><select className="periodSelect" value={period} onChange={event=>setPeriod(event.target.value)}><option>Last 30 days</option><option>Last 7 days</option><option>This year</option><option>All time</option></select></label></header>
    <section className="adminStatGrid">{(pathname === '/transactions' ? [['Transactions','4','In this overview'],['Approved','2','50% of total'],['Pending','1','Awaiting action'],['Declined','1','Needs attention']] : page.stats).map(([label,value,caption],index)=><article className="adminStat" key={label}><span>{label}</span><strong>{value}</strong><small>{caption}</small><i className={`adminStatMark mark-${index+1}`}/></article>)}</section>
    <section className="adminPanel"><div className="adminPanelHead"><div><h2>{heading}</h2><p>{note}</p></div><button className="adminExport" onClick={()=>downloadCsv(filtered,`${pathname.slice(1)||'dashboard'}-export.csv`)}><FileDownloadOutlinedIcon/> Export CSV</button></div>
      <div className="adminTools"><label className="adminSearch"><SearchRoundedIcon/><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search this list..."/></label><span>{filtered.length} {filtered.length===1?'record':'records'}</span></div>
      <div className="adminTableWrap"><table className="adminTable"><thead><tr><th>{pathname==='/transactions'?'Customer':pathname==='/messages'?'Contact':pathname==='/settings'?'Preference':'Name'}</th><th>Details</th><th>{pathname==='/transactions'||pathname==='/sales'?'Amount':pathname==='/messages'?'Received':'Value'}</th><th>Status</th><th>Action</th></tr></thead><tbody>
        {filtered.map(row=><React.Fragment key={row.id}><tr><td><strong>{row.name}</strong></td><td className="adminDetail">{row.detail}</td><td>{row.amount}</td><td><span className={`adminStatus ${row.status.toLowerCase().replaceAll(' ','-')}`}>{row.status}</span></td><td><button className="adminRowAction" onClick={()=>handleAction(row)}>{pathname==='/messages'?(row.status==='Unread'?'Mark read':'Mark unread'):pathname==='/feedback'?(row.status==='Needs review'?'Publish':'Flag'):pathname==='/reports'?'Details':pathname==='/settings'?'Open':'Details'} <MoreHorizRoundedIcon/></button></td></tr>
          {expanded===row.id&&<tr className="adminExpandedRow"><td colSpan="5"><div><CheckCircleOutlineRoundedIcon/><span><strong>{row.name}</strong> — {row.detail}. {pathname==='/settings'?'This preference section is ready to be connected to your account settings.':'Additional record information is shown here. Export the list above to keep a copy.'}</span><button onClick={()=>setExpanded(null)}>Close</button></div></td></tr>}</React.Fragment>)}
        {filtered.length===0&&<tr><td colSpan="5" className="adminEmpty">No matching records found. Try a different search.</td></tr>}
      </tbody></table></div>
    </section>
    {pathname==='/settings'&&<p className="adminSettingsHint">Theme preferences are available from the appearance control in the top navigation.</p>}
    <footer className="adminFootnote">Dashboard preview data · Connect a live data source when you are ready to use this workspace in production.</footer>
  </main>;
}
