import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Send, Bot, User, Mic, MicOff, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { apiClient, Message } from "@/lib/api";

interface ChatMessage extends Message {
  id: string;
  content: string;
  sender: "user" | "bot";
  timestamp: Date;
}

const ChatInterface = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      content: "Hello! I'm CityMate, your AI assistant for city services. How can I help you today?",
      sender: "bot",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [exampleQuestions, setExampleQuestions] = useState<string[]>([]);

  // Load example questions from API
  useEffect(() => {
    const loadExampleQuestions = async () => {
      try {
        const response = await apiClient.getExampleQuestions();
        if (response.success && response.data?.questions) {
          setExampleQuestions(response.data.questions.map((q: any) => q.question));
        }
      } catch (error) {
        console.error('Failed to load example questions:', error);
        // Fallback to default questions
        setExampleQuestions([
          "How do I report a pothole?",
          "What's the air quality today?",
          "When will water supply resume in my area?",
          "How to apply for a business license?",
        ]);
      }
    };

    loadExampleQuestions();
  }, []);

  const handleSendMessage = async (message: string) => {
    if (!message.trim() || isLoading) return;

    setIsLoading(true);

    // Add user message immediately
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content: message,
      sender: "user",
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);

    try {
      // Send message to backend
      const response = await apiClient.sendMessage(message, sessionId || undefined);
      
      if (response.success && response.data) {
        // Update session ID if this is a new session
        if (response.data.sessionId) {
          setSessionId(response.data.sessionId);
        }

        // Add bot response
        const botMessage: ChatMessage = {
          id: response.data.botMessage.id || (Date.now() + 1).toString(),
          content: response.data.botMessage.content,
          sender: "bot",
          timestamp: new Date(response.data.botMessage.timestamp),
          metadata: response.data.botMessage.metadata
        };
        setMessages(prev => [...prev, botMessage]);
      } else {
        // Fallback response if API fails
        const fallbackMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          content: `I understand you're asking about: "${message}". I'm here to help with city services, permits, and local information. For immediate assistance, you can call the city's main line at (555) 000-0000 or visit our website at city.gov.`,
          sender: "bot",
          timestamp: new Date()
        };
        setMessages(prev => [...prev, fallbackMessage]);
      }
    } catch (error) {
      console.error('Failed to send message:', error);
      
      // Error response
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: "I'm sorry, I'm having trouble connecting to the city services right now. Please try again in a moment or contact us directly at (555) 000-0000.",
        sender: "bot",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      setInputValue("");
    }
  };

  const handleExampleClick = (question: string) => {
    handleSendMessage(question);
  };

  const toggleVoice = () => {
    setIsListening(!isListening);
    // Voice functionality would be implemented here
  };

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold">
            Try CityMate Now
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Start a conversation with your AI city assistant. Ask any question about 
            city services, permits, or local information.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="shadow-medium border-0 overflow-hidden">
            <CardHeader className="bg-gradient-hero text-white p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">CityMate AI</h3>
                    <p className="text-sm text-white/80">Your civic assistant</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-sm text-white/80">Online</span>
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-0">
              {/* Messages Area */}
              <div className="h-96 overflow-y-auto p-6 space-y-4 bg-background">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      "flex gap-3 animate-slide-up",
                      message.sender === "user" ? "justify-end" : "justify-start"
                    )}
                  >
                    {message.sender === "bot" && (
                      <div className="w-8 h-8 rounded-full bg-gradient-hero flex items-center justify-center flex-shrink-0">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                    )}
                    <div
                      className={cn(
                        "max-w-xs lg:max-w-md px-4 py-3 rounded-lg shadow-chat",
                        message.sender === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-card border"
                      )}
                    >
                      <p className="text-sm leading-relaxed">{message.content}</p>
                      <p className="text-xs opacity-70 mt-2">
                        {new Date(message.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                    {message.sender === "user" && (
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                        <User className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                ))}
                
                {/* Loading indicator */}
                {isLoading && (
                  <div className="flex gap-3 justify-start">
                    <div className="w-8 h-8 rounded-full bg-gradient-hero flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className="bg-card border px-4 py-3 rounded-lg shadow-chat">
                      <div className="flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span className="text-sm">CityMate is thinking...</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Example Questions */}
              {messages.length === 1 && exampleQuestions.length > 0 && (
                <div className="px-6 py-4 bg-muted/50 border-t">
                  <p className="text-sm font-medium text-muted-foreground mb-3">
                    Try these example questions:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {exampleQuestions.map((question, index) => (
                      <button
                        key={index}
                        onClick={() => handleExampleClick(question)}
                        disabled={isLoading}
                        className="px-3 py-2 text-sm bg-card rounded-lg border hover:bg-accent hover:text-accent-foreground transition-colors text-left disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input Area */}
              <div className="p-6 bg-muted/30 border-t">
                <div className="flex gap-3">
                  <div className="flex-1 relative">
                    <Input
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Ask about city services, permits, or local information..."
                      className="pr-12 shadow-soft"
                      disabled={isLoading}
                      onKeyPress={(e) => {
                        if (e.key === "Enter" && !isLoading) {
                          handleSendMessage(inputValue);
                        }
                      }}
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      className={cn(
                        "absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 p-0",
                        isListening && "text-red-500 animate-pulse-soft"
                      )}
                      onClick={toggleVoice}
                      disabled={isLoading}
                    >
                      {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                    </Button>
                  </div>
                  <Button
                    onClick={() => handleSendMessage(inputValue)}
                    disabled={!inputValue.trim() || isLoading}
                    variant="civic"
                    size="lg"
                    className="px-6"
                  >
                    {isLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  {isLoading 
                    ? "Connecting to CityMate AI..." 
                    : "CityMate connects to real government APIs and provides actual data."
                  }
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ChatInterface;