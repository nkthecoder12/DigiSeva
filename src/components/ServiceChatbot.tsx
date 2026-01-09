import { useState, useEffect, useRef } from "react";
import { MessageCircle, X, ChevronRight, RotateCcw, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ServiceFlow, ChatStep } from "@/data/chatbotFlows";

type Message = {
  id: number;
  type: "bot" | "user";
  text: string;
  options?: { label: string; nextStep: string }[];
};

interface ServiceChatbotProps {
  serviceFlow: ServiceFlow;
  autoOpen?: boolean;
}

const ServiceChatbot = ({ serviceFlow, autoOpen = true }: ServiceChatbotProps) => {
  const [isOpen, setIsOpen] = useState(autoOpen);
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentStep, setCurrentStep] = useState<string>("welcome");
  const [history, setHistory] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Initialize with welcome message
    const welcomeStep = serviceFlow.steps["welcome"];
    if (welcomeStep) {
      setMessages([
        {
          id: 1,
          type: "bot",
          text: welcomeStep.text,
          options: welcomeStep.options,
        },
      ]);
    }
  }, [serviceFlow]);

  const handleOptionClick = (option: { label: string; nextStep: string }) => {
    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      type: "user",
      text: option.label,
    };

    // Handle special navigation
    if (option.nextStep === "exit") {
      navigate("/");
      return;
    }

    if (option.nextStep === "previous" && history.length > 0) {
      const prevStep = history[history.length - 1];
      setHistory(history.slice(0, -1));
      const step = serviceFlow.steps[prevStep];
      if (step) {
        const botMessage: Message = {
          id: messages.length + 2,
          type: "bot",
          text: step.text,
          options: step.options,
        };
        setMessages([...messages, userMessage, botMessage]);
        setCurrentStep(prevStep);
      }
      return;
    }

    // Get next step
    const nextStepData = serviceFlow.steps[option.nextStep];
    if (nextStepData) {
      setHistory([...history, currentStep]);
      setCurrentStep(option.nextStep);

      const botMessage: Message = {
        id: messages.length + 2,
        type: "bot",
        text: nextStepData.text,
        options: nextStepData.options,
      };

      setMessages([...messages, userMessage, botMessage]);
    }
  };

  const handleRestart = () => {
    const welcomeStep = serviceFlow.steps["welcome"];
    if (welcomeStep) {
      setMessages([
        {
          id: 1,
          type: "bot",
          text: welcomeStep.text,
          options: welcomeStep.options,
        },
      ]);
      setCurrentStep("welcome");
      setHistory([]);
    }
  };

  const handleGoHome = () => {
    navigate("/");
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
        <span className="absolute w-full h-full rounded-full bg-primary animate-ping opacity-20" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[400px] max-w-[calc(100vw-3rem)] h-[650px] max-h-[calc(100vh-6rem)] bg-card rounded-2xl shadow-chatbot border border-border flex flex-col overflow-hidden animate-slide-up">
          {/* Header */}
          <div className="flex items-center justify-between p-4 bg-primary text-primary-foreground">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">{serviceFlow.serviceName} Guide</h3>
                <p className="text-xs text-primary-foreground/80">Step-by-step assistance</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={handleRestart}
                className="p-2 hover:bg-primary-foreground/10 rounded-full transition-colors"
                aria-label="Restart conversation"
                title="Start over"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={handleGoHome}
                className="p-2 hover:bg-primary-foreground/10 rounded-full transition-colors"
                aria-label="Go to home"
                title="Go to home"
              >
                <Home className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-primary-foreground/10 rounded-full transition-colors"
                aria-label="Close chatbot"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Service Badge */}
          <div className="px-4 py-2 bg-secondary/50 border-b border-border">
            <span className="text-xs font-medium text-muted-foreground">
              Guiding you through: <span className="text-primary">{serviceFlow.serviceName}</span>
            </span>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[90%] ${
                    message.type === "user"
                      ? "bg-primary text-primary-foreground rounded-2xl rounded-br-md"
                      : "bg-secondary text-foreground rounded-2xl rounded-bl-md"
                  } px-4 py-3`}
                >
                  <p className="text-sm whitespace-pre-line leading-relaxed">{message.text}</p>

                  {/* Options */}
                  {message.options && message.options.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {message.options.map((option, index) => (
                        <button
                          key={index}
                          onClick={() => handleOptionClick(option)}
                          className="w-full flex items-center justify-between p-3 bg-card border border-border rounded-xl text-sm text-foreground hover:border-primary/50 hover:bg-primary/5 transition-colors text-left group"
                        >
                          <span>{option.label}</span>
                          <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Footer */}
          <div className="p-3 border-t border-border bg-secondary/30">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Select an option above to continue</span>
              <span className="text-primary font-medium">DigiSeva</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ServiceChatbot;
