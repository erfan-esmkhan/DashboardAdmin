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
  { title: 'OVERVIEW', links: [
    { label: 'Dashboard', to: '/', icon: SpaceDashboardRoundedIcon },
    { label: 'Analytics', to: '/', icon: QueryStatsRoundedIcon },
    { label: 'Sales', to: '/', icon: TrendingUpRoundedIcon }
  ]},
  { title: 'MANAGEMENT', links: [
    { label: 'Users', to: '/users', icon: PeopleAltRoundedIcon },
    { label: 'Add new user', to: '/newuser', icon: PersonAddAlt1RoundedIcon },
    { label: 'Products', to: '/products', icon: Inventory2RoundedIcon },
    { label: 'Transactions', to: '/products', icon: PaymentsRoundedIcon },
    { label: 'Reports', to: '/', icon: AssessmentRoundedIcon }
  ]},
  { title: 'COMMUNICATION', links: [
    { label: 'Messages', to: '/', icon: MailOutlineRoundedIcon, badge: '4' },
    { label: 'Feedback', to: '/', icon: ForumRoundedIcon }
  ]}
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebarWrapper">
        {groups.map(group => <section className="sidebarMenu" key={group.title}>
          <h3 className="sidebarTitle">{group.title}</h3>
          <nav className="sidebarList">
            {group.links.map(({ label, to, icon: Icon, badge }, index) => (
              <NavLink key={label} to={to} end={to === '/'} className={({ isActive }) => `sidebarListItem ${isActive && index === 0 ? 'active' : ''}`}>
                <Icon className="sidebarIcon" />
                <span>{label}</span>
                {badge && <span className="sidebarBadge">{badge}</span>}
              </NavLink>
            ))}
          </nav>
        </section>)}
        <div className="sidebarBottom">
          <div className="sidebarHelpIcon">?</div>
          <div><strong>Need some help?</strong><span>Visit our help center</span></div>
        </div>
        <div className="sidebarFooter"><SettingsRoundedIcon /><span>Settings</span></div>
      </div>
    </aside>
  );
}
