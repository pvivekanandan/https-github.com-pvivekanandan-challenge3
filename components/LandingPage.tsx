import React from 'react';
import { LogoIcon, GoogleIcon } from './Icons';

interface LandingPageProps {
  onEnter: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onEnter }) => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-background text-center p-4 animate-fade-in">
      <div className="max-w-md w-full">
        <LogoIcon className="w-24 h-24 text-primary mx-auto mb-6" />
        <h1 className="text-5xl font-bold text-text-main">
          Welcome to <span className="text-primary">The Daily</span>
        </h1>
        <p className="text-text-secondary mt-4 text-lg">
          Your Integrated Workspace. All your daily tools, streamlined into one cohesive dashboard.
        </p>
        <div className="mt-12 space-y-4">
          <button
            onClick={onEnter}
            className="w-full flex items-center justify-center bg-white text-gray-700 font-semibold py-3 px-6 rounded-lg text-lg hover:bg-gray-200 transition-colors duration-300 shadow-lg"
          >
            <GoogleIcon className="w-6 h-6 mr-3" />
            Sign in with Google
          </button>
          <div className="flex items-center justify-between space-x-4">
            <button
              onClick={onEnter}
              className="w-full bg-primary/20 text-primary font-bold py-3 px-8 rounded-lg text-lg hover:bg-primary/30 transition-colors duration-300"
            >
              Sign Up
            </button>
            <button
              onClick={onEnter}
              className="w-full bg-secondary text-text-main font-bold py-3 px-8 rounded-lg text-lg hover:bg-border transition-colors duration-300"
            >
              Sign In
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;