import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../components/ui/AuthenticationGuard';
import Icon from '../../components/AppIcon';
import AuthenticationTabs from './components/AuthenticationTabs';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import SocialLoginOptions from './components/SocialLoginOptions';
import ThemeToggle from './components/ThemeToggle';

const LoginRegisterPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState('login');
  const [isLoading, setIsLoading] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleAuthSuccess = () => {
    setIsLoading(true);
    
    // Add celebration micro-interaction
    setTimeout(() => {
      navigate('/dashboard');
    }, 1000);
  };

  const handleSocialLogin = async (socialData) => {
    setIsLoading(true);
    
    try {
      // Simulate social login processing
      await new Promise(resolve => setTimeout(resolve, 1500));
      handleAuthSuccess();
    } catch (error) {
      console.error('Social login failed:', error);
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center">
        <div className="glass-card p-8 text-center animate-scale-in">
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Icon name="GraduationCap" size={32} color="white" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">Welcome to Can I Bunk!</h3>
          <p className="text-muted-foreground">Setting up your dashboard...</p>
          <div className="flex justify-center mt-4">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between p-4 sm:p-6">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-elevation-2">
              <Icon name="GraduationCap" size={24} color="white" strokeWidth={2.5} />
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full flex items-center justify-center">
              <Icon name="Zap" size={10} color="var(--color-accent-foreground)" strokeWidth={3} />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">Can I Bunk</h1>
            <p className="text-xs text-muted-foreground -mt-1">Smart Attendance</p>
          </div>
        </div>
        
        <ThemeToggle />
      </header>
      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-md">
          {/* Welcome Section */}
          <div className="text-center mb-8 animate-fade-in">
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-elevation-3 glow-primary">
              <Icon name="BookOpen" size={40} color="white" strokeWidth={2} />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
              {activeTab === 'login' ? 'Welcome Back!' : 'Join Can I Bunk'}
            </h2>
            <p className="text-muted-foreground">
              {activeTab === 'login' ?'Sign in to track your attendance and make smart decisions' :'Create your account and start managing your attendance smartly'
              }
            </p>
          </div>

          {/* Authentication Card */}
          <div className="glass-card animate-fade-in">
            <AuthenticationTabs 
              activeTab={activeTab} 
              onTabChange={setActiveTab} 
            />

            {activeTab === 'login' ? (
              <LoginForm onSuccess={handleAuthSuccess} />
            ) : (
              <RegisterForm onSuccess={handleAuthSuccess} />
            )}

            <div className="mt-8">
              <SocialLoginOptions onSocialLogin={handleSocialLogin} />
            </div>
          </div>

          {/* Footer */}
          <div className="text-center mt-8 animate-fade-in">
            <p className="text-xs text-muted-foreground">
              © {new Date()?.getFullYear()} Can I Bunk. Made with ❤️ for students.
            </p>
          </div>
        </div>
      </div>
      {/* Background Decorations */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-secondary/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-3/4 left-1/3 w-32 h-32 bg-accent/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>
    </div>
  );
};

export default LoginRegisterPage;