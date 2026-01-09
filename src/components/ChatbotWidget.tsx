import { useState } from "react";
import { MessageCircle, X, Send, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type Message = {
  id: number;
  type: "bot" | "user";
  text: string;
  options?: string[];
};

const initialMessages: Message[] = [
  {
    id: 1,
    type: "bot",
    text: "Namaste! 🙏 Welcome to DigiSeva. This is a guided demo to help you understand steps, documents, and process. It does not submit any real application.",
    options: [],
  },
  {
    id: 2,
    type: "bot",
    text: "What would you like help with today?",
    options: [
      "Apply for Income Certificate",
      "Get Birth Certificate",
      "Scholarship Application",
      "Other Services",
    ],
  },
];

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState("");

  const handleOptionClick = (option: string) => {
    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      type: "user",
      text: option,
    };

    // Add bot response based on selection
    let botResponse: Message;

    if (option === "Apply for Income Certificate") {
      botResponse = {
        id: messages.length + 2,
        type: "bot",
        text: "Great choice! For Income Certificate, you'll need:\n\n✅ Aadhaar Card\n✅ Ration Card\n✅ Salary slip or Income proof\n\nDo you have these documents ready?",
        options: ["Yes, I have all documents", "What if I don't have Aadhaar?", "Go back to main menu"],
      };
    } else if (option === "Get Birth Certificate") {
      botResponse = {
        id: messages.length + 2,
        type: "bot",
        text: "For Birth Certificate registration, you'll need:\n\n✅ Hospital discharge summary\n✅ Parent's Aadhaar cards\n✅ Marriage certificate\n\nIs the birth registration for a newborn?",
        options: ["Yes, newborn (within 21 days)", "Delayed registration", "Go back to main menu"],
      };
    } else if (option === "Yes, I have all documents") {
      botResponse = {
        id: messages.length + 2,
        type: "bot",
        text: "Excellent! Here's how it typically works (demo only):\n\n1️⃣ Visit your nearest CSC center or the official state portal\n2️⃣ Carry original + photocopy of documents\n3️⃣ In the actual portal, you will be asked to provide your details (name, address, income, purpose)\n4️⃣ You may need to pay a small fee\n\nWhat would you like to do next?",
        options: ["Find nearest CSC", "See required details", "Go back to main menu"],
      };
    } else {
      botResponse = {
        id: messages.length + 2,
        type: "bot",
        text: "I can help you with that! This is a guided demo to explain the steps and documents you will see on the actual government portals.",
        options: ["Continue", "Go back to main menu"],
      };
    }

    if (option === "Go back to main menu") {
      setMessages(initialMessages);
    } else {
      setMessages([...messages, userMessage, botResponse]);
    }
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      type: "user",
      text: inputValue,
    };

    const botResponse: Message = {
      id: messages.length + 2,
      type: "bot",
      text: "Thank you for your message! Let me help you with that. Please select an option below or describe your query in more detail.",
      options: ["Apply for Certificate", "Check Application Status", "Speak to Agent"],
    };

    setMessages([...messages, userMessage, botResponse]);
    setInputValue("");
  };

  return (
    <>
      {/* Chat Widget Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-primary shadow-chatbot flex items-center justify-center hover:scale-105 transition-transform ${
          isOpen ? "hidden" : "block"
        }`}
        aria-label="Open chatbot"
      >
        <MessageCircle className="w-7 h-7 text-primary-foreground" />
        {/* Pulse animation */}
        <span className="absolute w-full h-full rounded-full bg-primary animate-ping opacity-20" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-3rem)] h-[600px] max-h-[calc(100vh-6rem)] bg-card rounded-2xl shadow-chatbot border border-border flex flex-col overflow-hidden animate-slide-up">
          {/* Header */}
          <div className="flex items-center justify-between p-4 bg-primary text-primary-foreground">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold">DigiSeva Assistant</h3>
                <p className="text-xs text-primary-foreground/80">Always here to help</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-primary-foreground/10 rounded-full transition-colors"
              aria-label="Close chatbot"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] ${
                    message.type === "user"
                      ? "bg-primary text-primary-foreground rounded-2xl rounded-br-md"
                      : "bg-secondary text-foreground rounded-2xl rounded-bl-md"
                  } px-4 py-3`}
                >
                  <p className="text-sm whitespace-pre-line">{message.text}</p>
                  
                  {/* Options */}
                  {message.options && message.options.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {message.options.map((option) => (
                        <button
                          key={option}
                          onClick={() => handleOptionClick(option)}
                          className="w-full flex items-center justify-between p-3 bg-card border border-border rounded-xl text-sm text-foreground hover:border-primary/50 hover:bg-primary/5 transition-colors text-left"
                        >
                          <span>{option}</span>
                          <ChevronRight className="w-4 h-4 text-muted-foreground" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                placeholder="Type your question..."
                className="flex-1 px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30"
              />
              <Button
                onClick={handleSend}
                size="icon"
                className="rounded-xl w-12 h-12"
              >
                <Send className="w-5 h-5" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-2">
              Powered by DigiSeva AI Assistant
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatbotWidget;
