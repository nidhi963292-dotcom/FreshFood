import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { data as apiData } from "../restApi.json";
import toast from "react-hot-toast";
import {
  RiRobot2Line,
  RiSendPlane2Fill,
  RiSparklingFill,
  RiVolumeUpLine,
  RiVolumeMuteLine,
  RiRefreshLine,
  RiCloseLine,
  RiShoppingBag3Line,
  RiCalendarEventLine,
  RiRestaurantLine,
} from "react-icons/ri";

const restaurantData = apiData[0] || {};
const allDishes = restaurantData.dishes || [];

// Intelligent culinary conversation engine
const generateBotResponse = (userText) => {
  const text = userText.toLowerCase().trim();

  // 1. Greetings & Persona
  if (
    text === "hi" ||
    text === "hello" ||
    text === "hey" ||
    text.includes("who are you") ||
    text.includes("your name") ||
    text.includes("what can you do")
  ) {
    return {
      text: "👋 Bonjour! I'm **Chef Remy AI** 🤖👨‍🍳, your personal gourmet culinary concierge at Fresh Food! I can recommend mouthwatering dishes based on your cravings, diet, or mood, help you build the perfect meal, or guide you with reservations. What are you in the mood for today?",
      dishes: [],
      chips: ["🌟 Chef's Special", "🌅 Breakfast", "🍔 Quick Lunch", "🍷 Dinner For Tonight", "📅 Book a Table"],
    };
  }

  // 2. Chef's Specials & Top Recommendations
  if (
    text.includes("special") ||
    text.includes("popular") ||
    text.includes("best dish") ||
    text.includes("signature") ||
    text.includes("recommend") ||
    text.includes("favorite") ||
    text.includes("top pick")
  ) {
    const recommended = allDishes.filter((d) => [1, 2, 7].includes(d.id));
    return {
      text: "✨ Our Head Chef **Jonathan Tyler** highly recommends these crowd favorites! Each dish is prepared with fresh local farm ingredients and bursting with bold flavors:",
      dishes: recommended,
      chips: ["🍖 Tell me about Lamb Rump", "🐟 Tell me about Salmon", "🍝 Want Italian Spaghetti", "🍰 Got Desserts?"],
    };
  }

  // 3. Breakfast Options
  if (
    text.includes("breakfast") ||
    text.includes("morning") ||
    text.includes("brunch") ||
    text.includes("early")
  ) {
    const breakfastDishes = allDishes.filter(
      (d) => d.category.toLowerCase() === "breakfast" || d.id === 3
    );
    return {
      text: "🌅 Start your day on a high note! Our signature breakfast dish is pan-seared to perfection with delicate fresh herbs:",
      dishes: breakfastDishes,
      chips: ["🍔 What about lunch?", "🍷 Show dinner menu", "🍰 Something sweet"],
    };
  }

  // 4. Lunch Options
  if (
    text.includes("lunch") ||
    text.includes("burger") ||
    text.includes("afternoon") ||
    text.includes("quick meal") ||
    text.includes("snack")
  ) {
    const lunchDishes = allDishes.filter(
      (d) => d.category.toLowerCase() === "lunch" || d.title.toLowerCase().includes("burger")
    );
    return {
      text: "🍔 Looking for an energizing midday feast? You can't go wrong with our succulent **Beef Burger Meal** handcrafted by Fast Food Chef Jhon Doe:",
      dishes: lunchDishes,
      chips: ["🍝 Italian dishes", "🐟 Seafood options", "🍷 Dinner recommendations"],
    };
  }

  // 5. Dinner / Romantic / Fine Dining
  if (
    text.includes("dinner") ||
    text.includes("romantic") ||
    text.includes("evening") ||
    text.includes("date night") ||
    text.includes("luxury") ||
    text.includes("night")
  ) {
    const dinnerDishes = allDishes.filter(
      (d) => d.category.toLowerCase() === "dinner"
    ).slice(0, 3);
    return {
      text: "🍷 For an unforgettable dinner dining experience, here are our premier culinary creations curated by Sous Chef Wade Warren:",
      dishes: dinnerDishes,
      chips: ["📅 Book a dinner table", "🍰 Add a dessert", "✨ Show more dinner dishes"],
    };
  }

  // 6. Seafood / Fish
  if (
    text.includes("fish") ||
    text.includes("seafood") ||
    text.includes("salmon") ||
    text.includes("bass") ||
    text.includes("mussels")
  ) {
    const seafood = allDishes.filter(
      (d) =>
        d.title.toLowerCase().includes("salmon") ||
        d.title.toLowerCase().includes("bass") ||
        d.title.toLowerCase().includes("fish") ||
        d.title.toLowerCase().includes("mussels")
    );
    return {
      text: "🌊 Ah, a fellow seafood connoisseur! Our seafood is wild-caught, sustainably sourced, and packed with ocean-fresh zest:",
      dishes: seafood,
      chips: ["🍝 Italian Spaghetti", "🥩 Meat dishes", "🍷 View full menu"],
    };
  }

  // 7. Pasta / Italian
  if (
    text.includes("pasta") ||
    text.includes("spaghetti") ||
    text.includes("italian") ||
    text.includes("noodles")
  ) {
    const pasta = allDishes.filter((d) =>
      d.title.toLowerCase().includes("spaghetti")
    );
    return {
      text: "🇮🇹 Mamma Mia! Our **Italian Spaghetti** is tossed in a rich, slow-simmered artisanal sauce with fresh parmesan & fragrant basil:",
      dishes: pasta,
      chips: ["🍷 Recommend wine / dinner", "🍰 Dessert pairing", "🍔 Show lunch"],
    };
  }

  // 8. Meat / Lamb / Beef / Steak
  if (
    text.includes("meat") ||
    text.includes("lamb") ||
    text.includes("beef") ||
    text.includes("chicken") ||
    text.includes("steak")
  ) {
    const meats = allDishes.filter(
      (d) =>
        d.title.toLowerCase().includes("lamb") ||
        d.title.toLowerCase().includes("burger")
    );
    return {
      text: "🥩 Savory, juicy, and cooked to exquisite perfection! Here are our premier meat selections:",
      dishes: meats,
      chips: ["🍷 Dinner dishes", "📅 Reserve a table", "🍰 What's for dessert?"],
    };
  }

  // 9. Desserts / Sweet / Strawberry
  if (
    text.includes("dessert") ||
    text.includes("sweet") ||
    text.includes("strawberry") ||
    text.includes("cake") ||
    text.includes("chocolate") ||
    text.includes("sugar")
  ) {
    const sweets = allDishes.filter((d) =>
      d.title.toLowerCase().includes("strawberry")
    );
    return {
      text: "🍓 Sweet tooth calling? Indulge in our exquisite **Stuffed Strawberry** dessert, blending luscious berries with silky mascarpone cream:",
      dishes: sweets,
      chips: ["🍷 Complete 3-course meal", "🍔 Show lunch", "🌟 Chef's special"],
    };
  }

  // 10. Table Booking / Reservation
  if (
    text.includes("table") ||
    text.includes("reservation") ||
    text.includes("book") ||
    text.includes("reserve") ||
    text.includes("seat")
  ) {
    return {
      text: "📅 We'd love to host you! We are open daily from **05:00 PM to 12:00 AM** at **CMRIT, Bengaluru**.\n\nYou can easily book a table right now using our reservation form on the home page!",
      dishes: [],
      action: "reservation",
      chips: ["📅 Take me to Reservation", "🍽️ View Menu", "🌟 Chef's special"],
    };
  }

  // 11. Restaurant Info, Timings, Location, Team
  if (
    text.includes("location") ||
    text.includes("where are you") ||
    text.includes("timing") ||
    text.includes("hours") ||
    text.includes("open") ||
    text.includes("address") ||
    text.includes("cmrit")
  ) {
    return {
      text: "📍 **Fresh Food Restaurant**\n- 📌 **Address**: CMRIT, Bengaluru\n- ⏰ **Timings**: Open Every Day from **05:00 PM to 12:00 AM**\n- 👨‍🍳 **Kitchen**: 20 master chefs with 8+ years of culinary artistry.\n\nWould you like to reserve a table or order online?",
      dishes: [],
      chips: ["📅 Reserve a Table", "🍕 What's on the menu?", "🌟 Chef's Recommendation"],
    };
  }

  // 12. Budget / Price questions
  if (
    text.includes("price") ||
    text.includes("cost") ||
    text.includes("cheap") ||
    text.includes("affordable") ||
    text.includes("budget")
  ) {
    const budgetDishes = [...allDishes].sort((a, b) => a.price - b.price).slice(0, 3);
    return {
      text: "💰 Great value without compromising gourmet quality! Here are our best value dishes starting at just $16.99:",
      dishes: budgetDishes,
      chips: ["🍔 Beef Burger Meal", "🍓 Stuffed Strawberry", "🐟 Pan Seared Sea Bass"],
    };
  }

  // 13. Full Course Meal
  if (
    text.includes("course") ||
    text.includes("full meal") ||
    text.includes("combo") ||
    text.includes("complete meal")
  ) {
    const starter = allDishes.find((d) => d.id === 6) || allDishes[0]; // Mussels soup
    const main = allDishes.find((d) => d.id === 1) || allDishes[1]; // Lamb rump
    const dessert = allDishes.find((d) => d.id === 4) || allDishes[3]; // Strawberry
    return {
      text: "👑 Here is my curated **Chef's Grand 3-Course Experience**:\n1. 🥣 **Starter**: Fresh Mussels Soup\n2. 🥩 **Main**: Slow-Roasted Lamb Rump\n3. 🍓 **Dessert**: Artisan Stuffed Strawberry",
      dishes: [starter, main, dessert],
      chips: ["➕ Add All to Cart", "🍷 Wine pairing", "📅 Reserve a table"],
    };
  }

  // 14. Food Joke or Fun
  if (
    text.includes("joke") ||
    text.includes("funny") ||
    text.includes("laugh")
  ) {
    const jokes = [
      "Why did the tomato blush? Because it saw the salad dressing! 🍅🥗",
      "What do you call a fake noodle? An Impasta! 🍝😂",
      "Why did the chef put the bread in a cage? Because it was a roll model on the run! 🥖🏃‍♂️",
      "What is a culinary robot's favorite dish? Micro-chips with spicy salsa! 🤖🌶️",
    ];
    const joke = jokes[Math.floor(Math.random() * jokes.length)];
    return {
      text: `${joke}\n\nSpeaking of delicious food, what can I whip up for your appetite? 👨‍🍳`,
      dishes: [],
      chips: ["🌟 Chef's Special", "🍔 Lunch Favorites", "🍷 Dinner Delights"],
    };
  }

  // 15. Thank you / Nice words
  if (
    text.includes("thank") ||
    text.includes("great") ||
    text.includes("awesome") ||
    text.includes("good bot") ||
    text.includes("bye")
  ) {
    return {
      text: "😊 It's my absolute pleasure! Bon Appétit! If your tummy rumbles again, just click on me anytime. Happy dining! 🍽️✨",
      dishes: [],
      chips: ["🍽️ View Full Menu", "🛒 View Cart", "📅 Book a Table"],
    };
  }

  // 16. Default Fallback with Smart Search
  const matching = allDishes.filter(
    (d) =>
      d.title.toLowerCase().includes(text) ||
      d.category.toLowerCase().includes(text)
  );

  if (matching.length > 0) {
    return {
      text: `🍽️ I found these delectable dishes matching **"${userText}"**:`,
      dishes: matching,
      chips: ["🌟 Chef's Top Picks", "🍷 Dinner Specials", "📅 Book a Table"],
    };
  }

  return {
    text: `🤔 That sounds intriguing! While I consult my culinary cookbook for "${userText}", I'd love to tempt you with our signature dishes crafted by our senior chefs. Check these out:`,
    dishes: allDishes.slice(0, 3),
    chips: [
      "🌟 Chef's Recommendation",
      "🌅 Breakfast",
      "🍔 Lunch Burger",
      "🍷 Fine Dinner",
      "📅 Reserve a Table",
    ],
  };
};

const AIChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: "welcome-1",
      sender: "bot",
      text: "👋 **Hello food lover!** I'm **Chef Remy AI** 🤖👨‍🍳, your gourmet concierge. Tell me what you're craving or ask me for delicious recommendations!",
      dishes: [],
      chips: [
        "🌟 Chef's Special",
        "🌅 Breakfast",
        "🍔 Quick Lunch",
        "🍷 Romantic Dinner",
        "📅 Book a Table",
      ],
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [showTooltip, setShowTooltip] = useState(true);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  // Scroll to latest message
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, isOpen]);

  // Focus input on open
  useEffect(() => {
    if (isOpen && !isMinimized) {
      setHasUnread(false);
      setShowTooltip(false);
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isOpen, isMinimized]);

  // Text-To-Speech handler
  const speakText = (textToSpeak) => {
    if (!voiceEnabled || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      // Strip markdown symbols for clean audio
      const cleanText = textToSpeak.replace(/[*_#`~]/g, "");
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 1.05;
      utterance.pitch = 1.05;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Ignore speech synthesis errors gracefully
    }
  };

  const handleSendMessage = (textToSend = null) => {
    const query = (textToSend !== null ? textToSend : inputText).trim();
    if (!query) return;

    // Add user message
    const userMsg = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: query,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    // Handle special chip navigation
    if (query === "📅 Book a Table" || query === "📅 Take me to Reservation") {
      setTimeout(() => {
        setIsTyping(false);
        const botMsg = {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: "🚀 Taking you right to our Table Reservation section! Please choose your preferred date, time, and table size.",
          dishes: [],
          chips: ["🌟 Chef's Special", "🍽️ View Menu", "🛒 View Cart"],
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages((prev) => [...prev, botMsg]);
        speakText(botMsg.text);

        if (location.pathname === "/") {
          const resElement = document.getElementById("reservation");
          if (resElement) resElement.scrollIntoView({ behavior: "smooth" });
        } else {
          navigate("/", { state: { scrollTo: "reservation" } });
        }
      }, 600);
      return;
    }

    if (query === "➕ Add All to Cart") {
      setTimeout(() => {
        setIsTyping(false);
        const trio = [
          allDishes.find((d) => d.id === 6) || allDishes[0],
          allDishes.find((d) => d.id === 1) || allDishes[1],
          allDishes.find((d) => d.id === 4) || allDishes[3],
        ];
        trio.forEach((dish) => dish && addToCart(dish));
        toast.success("🎉 Added the 3-Course Experience to your cart!", { duration: 3500 });
        const botMsg = {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: "✨ Magnifique! I've placed all 3 courses directly into your cart. Ready to feast?",
          dishes: [],
          chips: ["🛒 Open Cart", "📅 Book a Table", "🌟 More Dishes"],
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages((prev) => [...prev, botMsg]);
        speakText(botMsg.text);
      }, 600);
      return;
    }

    if (query === "🛒 Open Cart" || query === "🛒 View Cart") {
      navigate("/cart");
      setIsTyping(false);
      return;
    }

    if (query === "🍽️ View Full Menu" || query === "🍽️ View Menu") {
      navigate("/menu");
      setIsTyping(false);
      return;
    }

    // Simulate natural AI thinking delay
    setTimeout(() => {
      const botResponse = generateBotResponse(query);
      const botMsg = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: botResponse.text,
        dishes: botResponse.dishes || [],
        chips: botResponse.chips || [],
        action: botResponse.action,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setIsTyping(false);
      setMessages((prev) => [...prev, botMsg]);
      speakText(botResponse.text);
    }, 650);
  };

  const handleAddDishToCart = (dish) => {
    addToCart(dish);
    toast.success(`🛒 Added ${dish.title} ($${dish.price}) to cart!`, {
      icon: "😋",
      duration: 3000,
    });
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: "bot",
        text: "✨ Fresh culinary chat started! What can I help you savor today?",
        dishes: [],
        chips: [
          "🌟 Chef's Special",
          "🌅 Breakfast",
          "🍔 Quick Lunch",
          "🍷 Romantic Dinner",
          "📅 Book a Table",
        ],
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
    toast("Chat history cleared", { icon: "🧹" });
  };

  return (
    <aside aria-label="AI Food Concierge Chatbot" className="aiChatbotWrapper">
      {/* Floating Robot Trigger Button */}
      {!isOpen && (
        <div className="floatingRobotContainer">
          {showTooltip && (
            <div className="robotTooltip">
              <span>Hungry? Ask Chef Bot! 🤖✨</span>
              <button
                className="tooltipClose"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowTooltip(false);
                }}
              >
                ×
              </button>
            </div>
          )}
          <button
            className={`robotTriggerBtn ${hasUnread ? "pulseGlow" : ""}`}
            onClick={() => {
              setIsOpen(true);
              setIsMinimized(false);
            }}
            title="Chat with Chef Remy AI"
            aria-label="Open AI Food Concierge Chat"
          >
            <div className="robotIconInner">
              <RiRobot2Line className="robotIcon" />
              <span className="chefHatBadge">👨‍🍳</span>
            </div>
            {hasUnread && <span className="unreadDot" />}
          </button>
        </div>
      )}

      {/* Floating Chat Window */}
      {isOpen && (
        <div className={`aiChatModal ${isMinimized ? "minimized" : ""}`}>
          {/* Header */}
          <div className="chatHeader">
            <div className="chatHeaderLeft">
              <div className="botAvatarBadge">
                <RiRobot2Line className="botHeaderIcon" />
                <span className="onlineStatus" />
              </div>
              <div className="botHeaderInfo">
                <h3>Chef Remy AI <span>BOT</span></h3>
                <p>Culinary Concierge • Fresh Food</p>
              </div>
            </div>
            <div className="chatHeaderActions">
              <button
                className={`headerActionBtn ${voiceEnabled ? "activeVoice" : ""}`}
                onClick={() => {
                  setVoiceEnabled(!voiceEnabled);
                  toast(
                    !voiceEnabled
                      ? "🔊 Voice speech enabled!"
                      : "🔇 Voice speech muted",
                    { duration: 2000 }
                  );
                }}
                title={voiceEnabled ? "Mute Voice" : "Enable Voice Read-Aloud"}
              >
                {voiceEnabled ? <RiVolumeUpLine /> : <RiVolumeMuteLine />}
              </button>
              <button
                className="headerActionBtn"
                onClick={handleResetChat}
                title="Restart Chat"
              >
                <RiRefreshLine />
              </button>
              <button
                className="headerActionBtn"
                onClick={() => setIsMinimized(!isMinimized)}
                title={isMinimized ? "Expand" : "Minimize"}
              >
                {isMinimized ? "🗖" : "🗕"}
              </button>
              <button
                className="headerActionBtn closeBtn"
                onClick={() => setIsOpen(false)}
                title="Close Chat"
              >
                <RiCloseLine />
              </button>
            </div>
          </div>

          {/* Body */}
          {!isMinimized && (
            <>
              <div className="chatMessagesContainer">
                <div className="chatTimestampNotice">
                  <span>Powered by Chef AI • Fresh Local Ingredients</span>
                </div>

                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`chatMessageRow ${
                      msg.sender === "user" ? "userRow" : "botRow"
                    }`}
                  >
                    {msg.sender === "bot" && (
                      <div className="botRowAvatar">
                        <RiRobot2Line />
                      </div>
                    )}

                    <div className="messageBubbleContent">
                      <div className="bubbleText">
                        {msg.text.split("\n").map((line, idx) => (
                          <p key={idx}>
                            {line.split(/(\*\*.*?\*\*)/).map((segment, sIdx) => {
                              if (segment.startsWith("**") && segment.endsWith("**")) {
                                return (
                                  <strong key={sIdx}>
                                    {segment.slice(2, -2)}
                                  </strong>
                                );
                              }
                              return segment;
                            })}
                          </p>
                        ))}
                      </div>

                      {/* Recommended Dish Cards */}
                      {msg.dishes && msg.dishes.length > 0 && (
                        <div className="botDishCardsList">
                          {msg.dishes.map((dish) => (
                            <div key={dish.id} className="botDishCard">
                              <div className="botDishImgWrap">
                                <img
                                  src={dish.image}
                                  alt={dish.title}
                                  onError={(e) => {
                                    e.target.src = "/lunch1.png";
                                  }}
                                />
                                <span className="botDishCategory">
                                  {dish.category}
                                </span>
                              </div>
                              <div className="botDishInfo">
                                <h4>{dish.title}</h4>
                                <div className="botDishFooter">
                                  <span className="botDishPrice">
                                    ${dish.price ? dish.price.toFixed(2) : "19.99"}
                                  </span>
                                  <button
                                    className="botAddToCartBtn"
                                    onClick={() => handleAddDishToCart(dish)}
                                    title="Add to Order"
                                  >
                                    <RiShoppingBag3Line /> Add
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Special Action Buttons */}
                      {msg.action === "reservation" && (
                        <button
                          className="botActionBannerBtn"
                          onClick={() => {
                            if (location.pathname === "/") {
                              const el = document.getElementById("reservation");
                              if (el) el.scrollIntoView({ behavior: "smooth" });
                            } else {
                              navigate("/", { state: { scrollTo: "reservation" } });
                            }
                          }}
                        >
                          <RiCalendarEventLine /> Book Your Table Now
                        </button>
                      )}

                      {/* Suggestion Chips */}
                      {msg.chips && msg.chips.length > 0 && (
                        <div className="messageChipsContainer">
                          {msg.chips.map((chip, cIdx) => (
                            <button
                              key={cIdx}
                              className="chatSuggestionChip"
                              onClick={() => handleSendMessage(chip)}
                            >
                              {chip}
                            </button>
                          ))}
                        </div>
                      )}

                      <span className="messageTime">{msg.time}</span>
                    </div>
                  </div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="chatMessageRow botRow">
                    <div className="botRowAvatar">
                      <RiRobot2Line />
                    </div>
                    <div className="messageBubbleContent typingBubble">
                      <span className="typingDot" />
                      <span className="typingDot" />
                      <span className="typingDot" />
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Input Form */}
              <form
                className="chatInputForm"
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
              >
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Ask for dishes, cravings, table booking..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="chatInputField"
                />
                <button
                  type="submit"
                  className="chatSendBtn"
                  disabled={!inputText.trim()}
                  title="Send message"
                >
                  <RiSendPlane2Fill />
                </button>
              </form>
            </>
          )}
        </div>
      )}
    </aside>
  );
};

export default AIChatBot;
