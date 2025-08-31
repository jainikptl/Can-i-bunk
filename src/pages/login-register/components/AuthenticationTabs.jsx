import React, { useState } from 'react';

import Icon from '../../../components/AppIcon';

const AuthenticationTabs = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'login', label: 'Sign In', icon: 'LogIn' },
    { id: 'register', label: 'Sign Up', icon: 'UserPlus' }
  ];

  return (
    <div className="flex bg-muted/30 rounded-xl p-1 mb-8">
      {tabs?.map((tab) => (
        <button
          key={tab?.id}
          onClick={() => onTabChange(tab?.id)}
          className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg transition-all duration-300 ${
            activeTab === tab?.id
              ? 'bg-surface shadow-elevation-2 text-foreground'
              : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
          }`}
        >
          <Icon 
            name={tab?.icon} 
            size={18} 
            className={activeTab === tab?.id ? 'text-primary' : ''} 
          />
          <span className="font-medium">{tab?.label}</span>
        </button>
      ))}
    </div>
  );
};

export default AuthenticationTabs;