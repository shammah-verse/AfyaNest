import { ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';

const ChatbotButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleChat = () => {
    setIsOpen(!isOpen);
    // Future: Integrate ChatGPT iframe or chat logic here
  };

  return (
    <>
      <button
        onClick={toggleChat}
        className="fixed bottom-24 right-6 z-[100] w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center bg-brand text-white rounded-full shadow-2xl hover:bg-brandLight hover:shadow-2xl transition-all duration-300 border-2 border-[#00B4D8]"
        style={{
          animation: 'chatBounce 3s infinite ease-in-out',
        }}
        title="Chat with AfyaBot"
      >
        <ChatBubbleLeftRightIcon className="w-7 h-7 sm:w-8 sm:h-8" />
        
        {/* Unread indicator dot */}
        <span className="absolute top-0 right-0 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00B4D8] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-[#00B4D8] border-2 border-brand"></span>
        </span>
      </button>

      {/* Placeholder Chat Window */}
      {isOpen && (
        <div className="fixed bottom-40 right-6 z-[101] w-80 sm:w-96 h-[400px] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden animate-in slide-in-from-bottom-5">
          <div className="bg-gradient-to-r from-brand to-brandLight p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
              <ChatBubbleLeftRightIcon className="w-6 h-6" />
              <h3 className="font-bold font-outfit">AfyaBot (ChatGPT)</h3>
            </div>
            <button onClick={toggleChat} className="text-white/80 hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="flex-1 bg-gray-50 p-4 overflow-y-auto flex flex-col justify-end">
            <div className="bg-[#00B4D8]/10 border border-[#00B4D8]/20 text-gray-800 p-3 rounded-lg rounded-tl-none self-start max-w-[80%] text-sm mb-4">
              Hello! I'm AfyaBot. How can I assist you with your health questions or prescriptions today? (ChatGPT Integration Pending)
            </div>
          </div>
          <div className="p-3 bg-white border-t border-gray-100 flex gap-2">
            <input 
              type="text" 
              placeholder="Ask a medical question..." 
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/50 text-sm"
              disabled
            />
            <button className="bg-[#00B4D8] text-white p-2 rounded-lg opacity-50 cursor-not-allowed">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes chatBounce {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-5px) scale(1.02); }
        }
      `}</style>
    </>
  );
};

export default ChatbotButton;
