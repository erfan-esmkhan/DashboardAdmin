import React from 'react';
import { NavLink } from 'react-router-dom';
import SpaceDashboardRoundedIcon from '@mui/icons-material/SpaceDashboardRounded';
import QueryStatsRoundedIcon from '@mui/icons-material/QueryStatsRounded';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import PeopleAltRoundedIcon from '@mui/icons-material/PeopleAltRounded';
import PersonAddAlt1RoundedIcon from '@mui/icons-material/PersonAddAlt1Rounded';
import Inventory2RoundedIcon from '@mui/icons-material/Inventory2Rounded';
import PaymentsRoundedIcon from '@mui/icons-material/PaymentsRounded';
import AssessmentRoundedIcon from '@mui/icons-material/AssessmentRounded';
import MailOutlineRoundedIcon from '@mui/icons-material/MailOutlineRounded';
import ForumRoundedIcon from '@mui/icons-material/ForumRounded';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
import './Sidebar.css';

const groups = [
  { title: 'WORKSPACE', links: [
    { label: 'Dashboard', to: '/', icon: SpaceDashboardRoundedIcon },
    { label: 'Analytics', to: '/analytics', icon: QueryStatsRoundedIcon },
    { label: 'Sales', to: '/sales', icon: TrendingUpRoundedIcon }
  ]},
  { title: 'MANAGEMENT', links: [
    { label: 'Users', to: '/users', icon: PeopleAltRoundedIcon },
    { label: 'Add new user', to: '/newuser', icon: PersonAddAlt1RoundedIcon },
    { label: 'Products', to: '/products', icon: Inventory2RoundedIcon },
    { label: 'Transactions', to: '/transactions', icon: PaymentsRoundedIcon },
    { label: 'Reports', to: '/reports', icon: AssessmentRoundedIcon }
  ]},
  { title: 'ENGAGEMENT', links: [
    { label: 'Messages', to: '/messages', icon: MailOutlineRoundedIcon, badge: '4' },
    { label: 'Feedback', to: '/feedback', icon: ForumRoundedIcon }
  ]}
];

export default function Sidebar() {
  return <aside className="sidebar"><div className="sidebarWrapper">
    {groups.map(group => <section className="sidebarMenu" key={group.title}>
      <h3 className="sidebarTitle">{group.title}</h3>
      <nav className="sidebarList">{group.links.map(({ label, to, icon: Icon, badge }) =>
        <NavLink key={label} to={to} end={to === '/'} className={({ isActive }) => `sidebarListItem ${isActive ? 'active' : ''}`}>
          <Icon className="sidebarIcon" /><span>{label}</span>{badge && <span className="sidebarBadge">{badge}</span>}
        </NavLink>
      )}</nav>
    </section>)}
    <div className="sidebarBottom"><div className="sidebarHelpIcon">?</div><div><strong>Need some help?</strong><span>Visit our help center</span></div></div>
    <NavLink to="/settings" className={({isActive}) => `sidebarFooter ${isActive ? 'active' : ''}`}><SettingsRoundedIcon /><span>Settings</span></NavLink>
  </div></aside>;
}
