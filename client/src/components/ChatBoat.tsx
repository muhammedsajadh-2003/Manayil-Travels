// import { useState, useEffect, useRef } from "react";
// import { useAuth } from "../context/userContext";

// export default function Chatbot() {
//     const [messages, setMessages] = useState<{ text: string, sender: string }[]>([]);
//     const [input, setInput] = useState("");
//     const chatEndRef = useRef<HTMLDivElement>(null);
//     const { user } = useAuth();

//     useEffect(() => {
//         const userId = localStorage.getItem("userId");
//         if (!userId) {
//             console.log("No user ID found. Showing an empty chat.");
//             return; // Don't fetch chat history if userId is missing
//         }

//         fetch(`/api/chatbot/chat-history`)
//             .then(res => res.json())
//             .then(data => {
//                 const chatHistory = data.map((chat: { userMessage: string, botReply: string }) => [
//                     { text: chat.userMessage, sender: "user" },
//                     { text: chat.botReply, sender: "bot" }
//                 ]).flat();
//                 setMessages(chatHistory);
//             })
//             .catch(error => console.error("Error fetching chat history:", error));
//     }, []);

//     useEffect(() => {
//         // Auto-scroll to the latest message
//         chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
//     }, [messages]);

//     const sendMessage = async () => {
//         if (!input.trim()) return;

//         const userId = localStorage.getItem("userId");
//         if (!userId) {
//             console.log("User is not logged in. Message won't be sent.");
//             return; // Don't allow sending messages if userId is missing
//         }

//         const newMessages = [...messages, { text: input, sender: "user" }];
//         setMessages(newMessages);
//         setInput("");

//         try {
//             const res = await fetch(`/api/chatbot/chat-bot`, {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify({ message: input, userId }),
//             });

//             const data = await res.json();
//             setMessages([...newMessages, { text: data.reply, sender: "bot" }]);
//         } catch (error) {
//             console.error("Chatbot error:", error);
//             setMessages([...newMessages, { text: "Error: Unable to get a response", sender: "bot" }]);
//         }
//     };

//     return (
//         <div className="w-96 p-4 bg-gray-100 rounded-lg shadow-lg">
//             <div className="h-64 overflow-y-auto border-b mb-2 p-2">
//                 {messages.length === 0 ? (
//                     <p className="text-gray-500 text-center">No messages yet. Start chatting!</p>
//                 ) : (
//                     messages.map((msg, i) => (
//                         <div key={i} className={`mb-2 ${msg.sender === "user" ? "text-right" : "text-left"}`}>
//                             <span className={`px-3 py-1 rounded-lg ${msg.sender === "user" ? "bg-blue-500 text-white" : "bg-gray-300"}`}>
//                                 {msg.text}
//                             </span>
//                         </div>
//                     ))
//                 )}
//                 <div ref={chatEndRef} /> {/* Auto-scroll anchor */}
//             </div>
//             <div className="flex">
//                 <input
//                     className="flex-1 p-2 border rounded-lg"
//                     value={input}
//                     onChange={(e) => setInput(e.target.value)}
//                     onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//                 />
//                 <button className="ml-2 px-4 py-2 bg-blue-500 text-white rounded-lg" onClick={sendMessage}>
//                     Send
//                 </button>
//             </div>
//         </div>
//     );
// }

"use client";

import { useState, useRef, useEffect } from "react";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bot, Stethoscope, User } from "lucide-react";

interface Message {
    content: string;
    role: "user" | "assistant";
    timestamp: Date;
}

function TypingIndicator() {
    return (
        <div className="flex items-center space-x-1.5">
            <div className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-typing-bounce" />
            <div className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-typing-bounce delay-150" />
            <div className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-typing-bounce delay-300" />
        </div>
    );
}

export default function ChatBot() {
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: Message = {
            content: input,
            role: "user",
            timestamp: new Date(),
        };
        setMessages(prev => [...prev, userMessage]);
        setInput("");

        try {
            setIsLoading(true);

            const response = await fetch("/api/chatbot/ask", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({ message: input }),
            });

            if (!response.ok) throw new Error("Failed to fetch response");

            const data = await response.json();
            if (!response.ok) throw new Error(data.error || "Request failed");

            simulateTypingEffect(data.response);
        } catch (error) {
            console.error("Chat error:", error);
            const errorMessage: Message = {
                content: error instanceof Error ? error.message : "Request failed",
                role: "assistant",
                timestamp: new Date(),
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const simulateTypingEffect = (fullMessage: string) => {
        const words = fullMessage.split(" ");
        let currentMessage = "";
        let index = 0;

        setIsLoading(true);
        setMessages(prev => [
            ...prev,
            { content: "", role: "assistant", timestamp: new Date() },
        ]);

        const typingInterval = setInterval(() => {
            if (index < words.length) {
                currentMessage += (index === 0 ? "" : " ") + words[index];
                setMessages(prev => {
                    const newMessages = [...prev];
                    newMessages[newMessages.length - 1] = {
                        ...newMessages[newMessages.length - 1],
                        content: currentMessage,
                    };
                    return newMessages;
                });
                index++;
            } else {
                clearInterval(typingInterval);
                setIsLoading(false);
            }
        }, 100); // Adjust the delay per word
    };

    return (
        <Card className="w-full max-w-xl shadow-xl rounded-2xl border-0 bg-background overflow-hidden mb-10">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/10 rounded-xl">
                        <Stethoscope className="h-6 w-6" />
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold">MediConnect Assistant</h2>
                        <p className="text-sm font-light opacity-90">AI-powered medical guidance</p>
                    </div>
                    <div className="ml-auto flex items-center gap-1.5">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                        <span className="text-xs">Online</span>
                    </div>
                </div>
            </CardHeader>

            <CardContent className="p-0 h-[500px]">
                <ScrollArea ref={scrollRef} className="h-full p-6">
                    <div className="flex flex-col gap-4">
                        {messages.map((message, index) => (
                            <div
                                key={index}
                                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"} gap-3`}
                            >
                                {message.role === "assistant" && (
                                    <Avatar className="h-10 w-10 border-2 border-blue-100">
                                        <AvatarImage src="/medical-bot.png" />
                                        <AvatarFallback className="bg-blue-100">
                                            <Bot className="h-5 w-5 text-blue-600" />
                                        </AvatarFallback>
                                    </Avatar>
                                )}

                                <div
                                    className={`max-w-[85%] rounded-2xl p-4 relative ${message.role === "user"
                                            ? "bg-blue-600 text-white rounded-br-none"
                                            : "bg-white text-gray-800 rounded-bl-none shadow-sm border border-gray-100"
                                        }`}
                                >
                                    <p className="leading-relaxed">{message.content}</p>
                                    <div className={`mt-2 text-xs flex ${message.role === "user" ? "text-blue-100" : "text-gray-500"
                                        }`}>
                                        <span>
                                            {message.timestamp.toLocaleTimeString([], {
                                                hour: "numeric",
                                                minute: "2-digit",
                                            })}
                                        </span>
                                    </div>
                                </div>

                                {message.role === "user" && (
                                    <Avatar className="h-10 w-10 border-2 border-blue-100">
                                        <AvatarImage src="/user-profile.png" />
                                        <AvatarFallback className="bg-blue-100">
                                            <User className="h-5 w-5 text-blue-600" />
                                        </AvatarFallback>
                                    </Avatar>
                                )}
                            </div>
                        ))}

                        {isLoading && (
                            <div className="flex items-center gap-3">
                                <Avatar className="h-10 w-10 border-2 border-blue-100">
                                    <AvatarImage src="/medical-bot.png" />
                                    <AvatarFallback className="bg-blue-100">
                                        <Bot className="h-5 w-5 text-blue-600" />
                                    </AvatarFallback>
                                </Avatar>
                                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                                    <TypingIndicator />
                                </div>
                            </div>
                        )}
                    </div>
                </ScrollArea>
            </CardContent>

            <CardFooter className="border-t p-6 bg-gray-50">
                <form onSubmit={handleSubmit} className="flex w-full gap-3">
                    <Input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type your health-related question..."
                        disabled={isLoading}
                        className="flex-1 rounded-full border-0 shadow-sm bg-white focus:ring-2 focus:ring-blue-500 h-12 px-6"
                    />
                    <Button
                        type="submit"
                        size="lg"
                        disabled={isLoading}
                        className="rounded-full h-12 w-12 p-0 bg-blue-600 hover:bg-blue-700 transition-colors"
                    >
                        {isLoading ? (
                            <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path d="M22 2L11 13" />
                                <path d="M22 2l-7 20-4-9-9-4 20-7z" />
                            </svg>
                        )}
                    </Button>
                </form>
            </CardFooter>
        </Card>
    );
}
