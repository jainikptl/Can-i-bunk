import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import HeaderNavigation from '../../components/ui/HeaderNavigation';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import { useAuth } from '../../components/ui/AuthenticationGuard';
import { useNotifications } from '../../components/ui/NotificationManager';
import ChatHeader from './components/ChatHeader';
import MessageBubble from './components/MessageBubble';
import QuickReplies from './components/QuickReplies';
import MoodSelector from './components/MoodSelector';
import MessageInput from './components/MessageInput';
import AttendanceContextPanel from './components/AttendanceContextPanel';

const AIChatCompanion = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { addNotification } = useNotifications();
  const messagesEndRef = useRef(null);
  
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [selectedMood, setSelectedMood] = useState(null);
  const [showContextPanel, setShowContextPanel] = useState(false);

  // Mock companion data
  const companion = {
    name: "Bunky",
    status: "Ready to help you make smart attendance decisions! 🎯",
    personality: "witty-sarcastic"
  };

  // Mock attendance data
  const attendanceData = {
    overall: 73,
    subjects: [
      { name: "Data Structures", percentage: 68, attended: 17, total: 25, canMiss: 1 },
      { name: "Machine Learning", percentage: 82, attended: 23, total: 28, canMiss: 4 },
      { name: "Web Development", percentage: 75, attended: 18, total: 24, canMiss: 2 },
      { name: "Database Systems", percentage: 71, attended: 15, total: 21, canMiss: 1 }
    ],
    streak: 3,
    bunksThisWeek: 2
  };

  // Mock upcoming classes
  const upcomingClasses = [
    { subject: "Data Structures", time: "10:00 AM", room: "Room 204", isNext: true },
    { subject: "Machine Learning", time: "2:00 PM", room: "Lab 301", isNext: false },
    { subject: "Web Development", time: "4:00 PM", room: "Room 105", isNext: false }
  ];

  // Initialize with welcome message
  useEffect(() => {
    const welcomeMessage = {
      id: 1,
      content: `Hey there! 👋 I'm Bunky, your sarcastic but helpful attendance companion.\n\nI see you're at 73% attendance - not terrible, but we've got some work to do! Ready to make some smart decisions about your classes?`,
      isUser: false,
      timestamp: new Date(),
      read: true
    };
    setMessages([welcomeMessage]);
  }, []);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const generateAIResponse = (userMessage, mood = null) => {
    const responses = {
      'should-attend': [
        `Looking at your 73% attendance... Yeah, you should probably attend. Unless you enjoy living dangerously! 😏`,
        `Your Data Structures attendance is at 68% - that's basically screaming "ATTEND ME!" So yes, go to class.`,
        `Well, you've bunked twice this week already. Maybe give your professors a break and show up? 🤷‍♂️`
      ],
      'risk-level': [
        `Your risk level? Let's just say you're walking on thin ice that's already cracking. 🧊\n\nData Structures: HIGH RISK (68%)\nOverall: MODERATE RISK (73%)`,
        `On a scale of 1-10, you're at about a 7 for risk. Time to be strategic about your bunks!`
      ],
      'motivate': [
        `Listen, I could give you some generic motivation, but let's be real - you're here because you need to attend class. So... attend class! 💪`,
        `You know what's motivating? Not having to explain to your parents why you failed due to attendance. Now get moving! 🚀`,
        `Your future self will thank you for attending today. Your current self might hate it, but hey, that's life! ✨`
      ],
      'attendance-stats': [
        `Here's the brutal truth:\n\n📊 Overall: 73% (Meh, could be worse)\n📚 Data Structures: 68% (Yikes!)\n🤖 Machine Learning: 82% (Not bad!)\n💻 Web Dev: 75% (Decent)\n🗄️ Database: 71% (Borderline)`
      ],
      'mood-tired': [
        `Tired? Join the club! But you know what's more tiring? Repeating the semester. Coffee exists for a reason! ☕`,
        `I get it, you're tired. But your attendance percentage is more tired than you are. Give it some energy!`
      ],
      'mood-sick': [
        `Actually sick or "sick"? 🤔 If you're genuinely unwell, rest up. If not... well, your attendance is already sick enough!`,
        `If you're really sick, take care of yourself. But if this is a strategic illness, your Data Structures attendance suggests you've been "sick" a lot lately! 😷`
      ],
      'mood-lazy': [
        `Lazy mood detected! 🦥 You know what's lazier? Having to repeat classes because of poor attendance. Choose your lazy wisely!`,
        `Being lazy is fine, but being lazy AND having 68% in Data Structures? That's just poor time management! 😴`
      ],
      'mood-motivated': [
        `Finally! Some motivation! 🔥 Channel that energy into attending your classes. Your attendance needs all the motivation it can get!`,
        `Love the motivation! Now use it to boost that 73% to something your parents won't question! 💪`
      ]
    };

    // Determine response type
    let responseKey = 'default';
    const lowerMessage = userMessage?.toLowerCase();
    
    if (lowerMessage?.includes('attend') || lowerMessage?.includes('should i go')) {
      responseKey = 'should-attend';
    } else if (lowerMessage?.includes('risk') || lowerMessage?.includes('danger')) {
      responseKey = 'risk-level';
    } else if (lowerMessage?.includes('motivate') || lowerMessage?.includes('inspire')) {
      responseKey = 'motivate';
    } else if (lowerMessage?.includes('stats') || lowerMessage?.includes('percentage')) {
      responseKey = 'attendance-stats';
    } else if (mood) {
      responseKey = `mood-${mood}`;
    }

    // Get random response or default
    const responseArray = responses?.[responseKey] || [
      `Interesting question! Let me think... 🤔\n\nWith your current attendance situation, I'd say focus on getting to class. Your future self will thank you!`,
      `You know, at 73% attendance, most of my advice boils down to: GO TO CLASS! 📚`,
      `I'm here to help, but honestly? Your attendance speaks louder than my advice right now! 😅`
    ];

    return responseArray?.[Math.floor(Math.random() * responseArray?.length)];
  };

  const handleSendMessage = async (messageContent) => {
    // Add user message
    const userMessage = {
      id: Date.now(),
      content: messageContent,
      isUser: true,
      timestamp: new Date(),
      read: true
    };
    
    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse = {
        id: Date.now() + 1,
        content: generateAIResponse(messageContent, selectedMood),
        isUser: false,
        timestamp: new Date(),
        read: true
      };

      // Add special content for certain messages
      if (messageContent?.toLowerCase()?.includes('stats') || messageContent?.toLowerCase()?.includes('risk')) {
        aiResponse.type = 'attendance-card';
        aiResponse.attendanceData = {
          percentage: attendanceData?.overall,
          status: attendanceData?.overall >= 80 ? 'Safe' : attendanceData?.overall >= 70 ? 'Caution' : 'Danger'
        };
      }

      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  const handleQuickReply = (reply) => {
    let message = '';
    switch (reply?.id) {
      case 'should-attend':
        message = 'Should I attend today?';
        break;
      case 'risk-level':
        message = 'What is my current risk level?';
        break;
      case 'motivate':
        message = 'I need some motivation to attend class';
        break;
      case 'attendance-stats':
        message = 'Show me my detailed attendance statistics';
        break;
      default:
        message = reply?.text;
    }
    handleSendMessage(message);
  };

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood?.id);
    const moodMessage = `I'm feeling ${mood?.label?.toLowerCase()} today. Any advice?`;
    handleSendMessage(moodMessage);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login-register');
  };

  const handleNotificationClick = () => {
    addNotification({
      type: 'info',
      title: 'Chat Notifications',
      message: 'You have 2 unread messages from Bunky',
      category: 'chat'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header Navigation */}
      <HeaderNavigation
        isAuthenticated={true}
        user={user}
        notificationCount={3}
        onNotificationClick={handleNotificationClick}
        onLogout={handleLogout}
      />
      {/* Main Content */}
      <div className="main-content flex">
        {/* Chat Area */}
        <div className="flex-1 flex flex-col max-w-4xl mx-auto">
          {/* Chat Header */}
          <ChatHeader
            companion={companion}
            isOnline={true}
            onBackClick={() => navigate('/dashboard')}
          />

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-background to-muted/20">
            {messages?.map((message) => (
              <MessageBubble
                key={message?.id}
                message={message}
                isUser={message?.isUser}
                timestamp={message?.timestamp}
              />
            ))}
            
            {/* Typing Indicator */}
            {isTyping && (
              <MessageBubble 
                isTyping={true}
                message={null}
                isUser={false}
                timestamp={new Date()}
              />
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          <QuickReplies
            onQuickReply={handleQuickReply}
            disabled={isTyping}
          />

          {/* Mood Selector */}
          <MoodSelector
            onMoodSelect={handleMoodSelect}
            selectedMood={selectedMood}
            disabled={isTyping}
          />

          {/* Message Input */}
          <MessageInput
            onSendMessage={handleSendMessage}
            disabled={isTyping}
            placeholder="Ask Bunky anything about your attendance..."
          />
        </div>

        {/* Desktop Context Panel */}
        <div className="hidden lg:block">
          <AttendanceContextPanel
            attendanceData={attendanceData}
            upcomingClasses={upcomingClasses}
          />
        </div>
      </div>
      {/* Bottom Navigation */}
      <BottomTabNavigation />
    </div>
  );
};

export default AIChatCompanion;