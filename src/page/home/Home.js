import React from 'react';
import Feature from '../../component/features/Feature';
import Chart from '../../component/chart/chart';
import './Home.css';
import { xAxisData } from '../../datas';
import WidgetSm from '../../component/widgetSm/widgetSm';
import WidgetLg from '../../component/WidgetLg/WidgetLg';
import CalendarTodayRoundedIcon from '@mui/icons-material/CalendarTodayRounded';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';

export default function Home() {
  return (
    <div className="home">
      <div className="pageHeading">
        <div><span className="eyebrow">OVERVIEW</span><h1>Dashboard</h1><p>Here’s what’s happening with your store today.</p></div>
        <button className="dateButton"><CalendarTodayRoundedIcon /> Last 30 days <span>⌄</span></button>
      </div>
      <div className="welcomeBanner">
        <div><span className="welcomeTag">YOUR WORKSPACE</span><h2>Welcome back, Erfan <span>✦</span></h2><p>Here’s a quick look at your business performance and activity.</p></div>
        <div className="bannerOrb"><span>✦</span></div>
        <div className="bannerMetric"><span>YOUR PERFORMANCE</span><strong>+24.8%</strong><small><ArrowOutwardRoundedIcon /> vs. last month</small></div>
      </div>
      <Feature />
      <div className="sectionHeading"><div><h2>Performance overview</h2><p>Track your sales and revenue over time</p></div><button className="textButton">View report <ArrowOutwardRoundedIcon /></button></div>
      <Chart grid data={xAxisData} title="Monthly revenue" dataKey="Sale" />
      <div className="sectionHeading activityHeading"><div><h2>Recent activity</h2><p>Stay up to date with your workspace</p></div><button className="textButton">View all <ArrowOutwardRoundedIcon /></button></div>
      <div className="homeWidget"><WidgetSm /><WidgetLg /></div>
    </div>
  );
}
