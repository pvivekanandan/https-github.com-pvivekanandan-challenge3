import React from 'react';

type IconProps = React.SVGProps<SVGSVGElement> & { className?: string };

const logoUrl = 'https://storage.cloud.google.com/vibe-coding-image/The%20Daily%20SaaS%20app.jpeg';

// Revert LogoIcon to be an SVG wrapper to fix visibility issues and maintain consistency.
// This change also makes the props type consistent with other icons.
export const LogoIcon: React.FC<IconProps> = (props) => (
  <svg {...props} viewBox="0 0 160 160" preserveAspectRatio="xMidYMid meet">
    <image href={logoUrl} height="160" width="160" />
  </svg>
);

export const GoogleIcon: React.FC<IconProps> = (props) => (
    <svg {...props} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M48 24C48 22.0427 47.836 20.1246 47.5259 18.2618H24.48V28.8H38.1925C37.5833 32.0416 35.7034 34.7925 32.8942 36.6975V43.2H41.5933C45.6534 39.3191 48 34.0286 48 24Z" fill="#4285F4"/>
        <path d="M24.48 48C31.2067 48 36.9367 45.6327 41.5933 42.2L32.8942 36.6975C30.6309 38.2209 27.76 39.1382 24.48 39.1382C17.9734 39.1382 12.3392 34.9964 10.375 29.58H1.47412V36.2573C5.90412 44.1355 14.505 48 24.48 48Z" fill="#34A853"/>
        <path d="M10.375 29.58C9.91412 28.1882 9.645 26.7118 9.645 25.2C9.645 23.6882 9.91412 22.2118 10.375 20.82H1.47412C0.542273 22.6182 0 24.8145 0 27C0 29.1855 0.542273 31.3818 1.47412 33.18H10.375V29.58Z" fill="#FBBC05"/>
        <path d="M24.48 9.86182C28.01 9.86182 30.795 11.2336 32.61 12.96L40.0167 5.7C36.9367 2.82 31.2067 0 24.48 0C14.505 0 5.90412 4.86455 1.47412 12.7427L10.375 19.42C12.3392 13.9936 17.9734 9.86182 24.48 9.86182Z" fill="#EA4335"/>
    </svg>
);

export const DashboardIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z" />
    </svg>
);

export const TodoListIcon: React.FC<IconProps> = (props) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 6h13M8 12h13M8 18h13M3 6h0.01M3 12h0.01M3 18h0.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export const StashIcon: React.FC<IconProps> = (props) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
    </svg>
);