import { useEffect, useRef, useState } from "react";
import { FaPaperPlane, FaRobot, FaUser } from "react-icons/fa";
import { IoClose } from "react-icons/io5";

const AIChatButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const [messages, setMessages] = useState([
    {
      role: "model",
      text: "Hi! I'm Orozco's virtual assistant. Ask me about his skills, projects, education, experience and more !"
    }
  ]);

  const toggleChat = () => setIsOpen(!isOpen);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userInput) => {
  const text = userInput.toLowerCase();

  if (text.includes("skill") || text.includes("tech") || text.includes("stack") || text.includes("tools") || text.includes("programming") || text.includes("programming languages")){
    return "John Paul Orozco's technical skills include HTML, CSS, JavaScript, PHP, Java, and C. He also has experience with React, Laravel, Node.js, and Express.js. For databases he works with MySQL, and he has experience with tools like Power Apps, Power Automate, Power BI, Git, GitHub, and VS Code.";
  }
   if (text.includes("Jhesrael") || text.includes("Samuel") || text.includes("Bryle") || text.includes("Klint")){
    return "They are my friend niggas";
  }

  if (text.includes("project") || text.includes("portfolio") || text.includes("built")) {
    return "John Paul is currently working as a Backend Developer in the USJ-R Capstone Hackathon where he implements backend logic and system features. He has also built data-driven applications using Power Apps and Power BI and developed RESTful APIs using Node.js and Express.js during his backend development bootcamp.";
  }

  if (text.includes("education") || text.includes("school") || text.includes("degree") || text.includes("study")) {
    return "John Paul Orozco is pursuing an Associate Degree in Computer Technology with a major in Software Development at the University of San Jose–Recoletos in Cebu City.";
  }

  if (text.includes("experience") || text.includes("work") || text.includes("intern") || text.includes("training")) {
    return "John Paul gained experience through the Alliance Rapid Application Development program where he built data-driven dashboards using Power Apps and Power BI and automated processes using Power Automate. He also completed a Backend Development Bootcamp where he developed RESTful APIs using Node.js and Express.js and designed MySQL databases.";
  }

  if (text.includes("competition") || text.includes("contest")) {
    return "John Paul participated in the Computer Programming 2 C Competition where he solved timed algorithmic challenges using the C programming language and demonstrated strong debugging and problem-solving skills.";
  }

  if (text.includes("sport") || text.includes("basketball") || text.includes("hobby") || text.includes("interest")) {
    return "Outside of technology, John Paul enjoys playing basketball. It helps him stay active, build teamwork skills, and maintain balance between studying and personal life.";
  }

  if (text.includes("strength") || text.includes("soft skill") || text.includes("ability")) {
    return "John Paul's strengths include problem solving, analytical thinking, adaptability, and learning agility. These skills help him quickly understand new technologies and collaborate effectively with teams.";
  }

  if (text.includes("goal") || text.includes("future") || text.includes("career")) {
    return "John Paul aims to become a professional software developer and continue improving his skills in backend development, full-stack applications, and modern web technologies while contributing to impactful software projects.";
  }

  if (text.includes("contact") || text.includes("email") || text.includes("hire") || text.includes("reach")) {
    return "You can contact John Paul Orozco through email at johnpaulorozco945@gmail.com or visit his portfolio website at orozco-portfolio.vercel.app.";
  }

  if (text.includes("hello") || text.includes("hi") || text.includes("hey")) {
    return "Hello! I'm John Paul Orozco's virtual assistant. Feel free to ask about his skills, projects, education, experience, or interests.";
  }

  return "That's a great question! You can learn more about John Paul through his portfolio or contact him directly via email.";
};
  const handleSend = () => {
    if (!inputValue.trim() || isLoading) return;

    const userText = inputValue;
    
    setMessages((prev) => [...prev, { role: "user", text: userText }]);
    setInputValue("");
    setIsLoading(true);

    setTimeout(() => {
      const botResponse = getBotResponse(userText);
      setMessages((prev) => [...prev, { role: "model", text: botResponse }]);
      setIsLoading(false);
    }, 800);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-[320px] sm:w-[350px] h-[450px] bg-[var(--card-bg)] border border-[var(--border-color)] rounded-2xl shadow-2xl flex flex-col overflow-hidden mb-4 animate-fade-in-up">

          <div className="bg-blue-600 p-4 text-white flex justify-between items-center z-10">
            <div className="flex items-center gap-2 font-bold text-sm">
              <FaRobot className="text-xl" /> Ask about John Paul
            </div>
            <button onClick={toggleChat} className="hover:text-blue-200 transition-colors">
              <IoClose size={24} />
            </button>
          </div>

          <div className="flex-1 p-4 overflow-y-auto text-sm space-y-4 bg-[var(--bg-color)]">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex items-start gap-2 ${
                  msg.role === "user" ? "flex-row-reverse" : ""
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-white flex-shrink-0 ${
                    msg.role === "user" ? "bg-slate-700" : "bg-blue-600"
                  }`}
                >
                  {msg.role === "user" ? <FaUser size={12} /> : <FaRobot size={14} />}
                </div>

                <p
                  className={`p-3 rounded-2xl shadow-sm max-w-[80%] leading-relaxed ${
                    msg.role === "user"
                      ? "bg-blue-600 text-white rounded-tr-none"
                      : "bg-[var(--card-bg)] border border-[var(--border-color)] text-[var(--text-primary)] rounded-tl-none"
                  }`}
                >
                  {msg.text}
                </p>
              </div>
            ))}

            {isLoading && (
              <div className="flex items-start gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white flex-shrink-0">
                  <FaRobot size={14} />
                </div>
                <div className="bg-[var(--card-bg)] border border-[var(--border-color)] p-3 rounded-2xl rounded-tl-none flex gap-1 items-center h-[44px]">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-3 bg-[var(--card-bg)] border-t border-[var(--border-color)] flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="E.g., What are your skills?"
              className="flex-1 bg-[var(--bg-color)] border border-[var(--border-color)] text-[var(--text-primary)] rounded-full px-4 py-2 text-sm focus:outline-none focus:border-blue-500"
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !inputValue.trim()}
              className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center disabled:opacity-50 flex-shrink-0"
            >
              <FaPaperPlane size={14} className="-ml-0.5" />
            </button>
          </div>

        </div>
      )}

      <button
        onClick={toggleChat}
        className="bg-blue-600 text-white w-14 h-14 rounded-full shadow-lg hover:scale-105 transition-all flex items-center justify-center"
      >
        {isOpen ? <IoClose size={26} /> : <FaRobot size={24} />}
      </button>
    </div>
  );
};

export default AIChatButton;