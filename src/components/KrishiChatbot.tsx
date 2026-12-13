import { useState, useRef, useEffect } from "react";
import { Send, Mic, Bot, User, Sprout } from "lucide-react";
import { cn } from "../utils/cn";

interface Message {
  id: number;
  type: "user" | "bot";
  text: string;
  time: string;
}

const initialMessages: Message[] = [
  {
    id: 1,
    type: "bot",
    text: "नमस्ते! 🙏 I'm your AI Krishi Assistant. I can help with crop diseases, fertilizer recommendations, weather advice, market prices, and more. Ask me anything in English or Nepali!",
    time: "Just now",
  },
];

const sampleResponses: Record<string, string> = {
  disease: "For crop diseases, I recommend using our AI Disease Detector tool. Common diseases in Nepal include:\n\n🌾 **Rice**: Blast, Bacterial Leaf Blight, Sheath Blight\n🍅 **Tomato/Potato**: Late Blight, Early Blight, Bacterial Wilt\n🌽 **Maize**: Northern Leaf Blight, Fall Armyworm, Stem Borer\n🥦 **Cauli/Cabbage**: Clubroot, Black Rot, Diamond Back Moth\n🥭 **Mango**: Powdery Mildew, Anthracnose, Mango Hopper\n🫚 **Ginger**: Rhizome Rot, Bacterial Wilt\n\nUpload a photo for accurate diagnosis with 97.5% accuracy.",
  fertilizer: "Fertilizer recommendations depend on your crop and soil. Here's a guide (NPK kg/ha):\n\n🌾 **Rice**: 100:60:40 | 💧 1200-2500mm water\n🌽 **Maize**: 120:60:40 | 🌡️ 18-27°C\n🍅 **Tomato**: 120:80:80 | 🌡️ 20-27°C\n🥔 **Potato**: 100:100:60 | 🌡️ 15-20°C\n🧅 **Onion**: 100:60:60 | 🌡️ 15-25°C\n🥦 **Cauliflower**: 120:80:60 + Boron\n🫚 **Ginger**: 75:50:50 + heavy organic\n🌿 **Wheat**: 100:50:50 | Winter crop\n\nUse our AI Fertilizer Tool for personalized schedules!",
  weather: "I can help you plan around weather! Use the AI Weather Advisor for:\n\n☀️ 7-day hyperlocal forecasts for all 77 districts\n💧 Irrigation scheduling with SMS alerts\n⚠️ Severe weather alerts (frost, hail, floods, drought)\n🌡️ Temperature and humidity tracking\n🗺️ District-specific microclimate data\n\n🏔️ Hills: Watch for frost in Dec-Feb\n🌴 Terai: Pre-monsoon irrigation critical in April-May\n\nLet me know your district for specific forecasts!",
  price: "Market prices update daily across major Nepali markets:\n\n📊 **Kalimati (Today)**:\n• Rice (Basmati): NPR 180-220/kg\n• Tomato: NPR 45-60/kg\n• Potato: NPR 30-40/kg\n• Onion: NPR 50-65/kg\n• Garlic: NPR 180-250/kg\n• Chicken (Live): NPR 380-450/kg\n\n📊 **Nepalgunj**:\n• Lentil: NPR 140-180/kg\n• Apple (Jumla): NPR 250-350/kg\n\n📊 **Birtamod**:\n• Large Cardamom: NPR 2800-4500/kg\n\nCheck our Market Dashboard for 50+ crops & live trends!",
  default: "Thank you for asking! As your AI Krishi assistant, I can help with:\n\n🔬 Crop disease detection (50+ crops)\n🧪 Fertilizer recommendations\n🌤️ Weather forecasts (all 77 districts)\n💰 Market prices (15+ markets, 50+ crops)\n📅 Crop planting calendars\n🐄🐐 Livestock health (cattle, buffalo, goat, poultry, fish)\n💰 Farm profit calculations\n🌾 Crop-specific guidance:\n  • Rice, Maize, Wheat, Millet, Buckwheat\n  • Potato, Tomato, Onion, Cauliflower, Chili\n  • Ginger, Cardamom, Tea, Coffee\n  • Mango, Banana, Apple, Orange, Litchi\n  • Lentil, Chickpea, Soybean\n  • Livestock, Poultry, Fish, Beekeeping\n\nAsk me about any crop! 🌾",
};

export default function KrishiChatbot({ embedded = false }: { embedded?: boolean }) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const getResponse = (text: string): string => {
    const lower = text.toLowerCase();
    if (lower.includes("disease") || lower.includes("रोग") || lower.includes("rog")) return sampleResponses.disease;
    if (lower.includes("fertilizer") || lower.includes("मल") || lower.includes("mal")) return sampleResponses.fertilizer;
    if (lower.includes("weather") || lower.includes("मौसम") || lower.includes("mausam")) return sampleResponses.weather;
    if (lower.includes("price") || lower.includes("market") || lower.includes("मूल्य") || lower.includes("बजार")) return sampleResponses.price;

    // Crop-specific knowledge
    if (lower.includes("rice") || lower.includes("धान") || lower.includes("dhan")) {
      return "🌾 **Rice (धान)** is Nepal's #1 staple crop. Key info:\n\n📅 **Planting**: June-July (Asar-Shrawan)\n💧 **Water**: Needs 1200-2500mm water\n🌡️ **Temp**: 20-35°C ideal\n🧪 **NPK**: 100:60:40 kg/ha\n⚠️ **Diseases**: Rice Blast, Bacterial Leaf Blight, Sheath Blight\n\nUse our disease detector to scan your rice crop!";
    }
    if (lower.includes("maize") || lower.includes("मकै") || lower.includes("corn")) {
      return "🌽 **Maize (मकै)** is Nepal's 2nd most important cereal.\n\n📅 **Planting**: March-April (hills), June-July (Terai)\n🌡️ **Temp**: 18-27°C\n🧪 **NPK**: 120:60:40 kg/ha\n💧 **Irrigation**: Critical at tasseling & silking\n⚠️ **Pests**: Fall Armyworm, Stem Borer\n\nMaize demand is rising for poultry feed!";
    }
    if (lower.includes("wheat") || lower.includes("गहुँ") || lower.includes("gahun")) {
      return "🌿 **Wheat (गहुँ)** is Nepal's 3rd major cereal, grown in winter.\n\n📅 **Planting**: November-December\n🌡️ **Temp**: 15-25°C\n🧪 **NPK**: 100:50:50 kg/ha\n💧 **Irrigation**: 3-4 times (crown root, tillering, flowering)\n⚠️ **Diseases**: Rust (yellow/brown/black), Powdery Mildew";
    }
    if (lower.includes("potato") || lower.includes("आलु") || lower.includes("alu")) {
      return "🥔 **Potato (आलु)** is a high-value cash crop in Nepal.\n\n📅 **Planting**: Sept-Oct (winter), Feb-Mar (summer)\n🌡️ **Temp**: 15-20°C\n🧪 **NPK**: 100:100:60 kg/ha\n⚠️ **Diseases**: Late Blight (most destructive!), Early Blight, Scab\n📈 **Yield**: 15-25 tons/ha with good management";
    }
    if (lower.includes("tomato") || lower.includes("गोलभेडा") || lower.includes("tamatar")) {
      return "🍅 **Tomato (गोलभेडा)** is highly profitable but disease-prone.\n\n📅 **Planting**: Year-round in Terai, Mar-Aug in hills\n🌡️ **Temp**: 20-27°C\n🧪 **NPK**: 120:80:80 kg/ha\n⚠️ **Diseases**: Late Blight, Early Blight, Bacterial Wilt, Blossom End Rot\n💡 Use plastic tunnels for off-season premium prices!";
    }
    if (lower.includes("onion") || lower.includes("प्याज") || lower.includes("pyaj")) {
      return "🧅 **Onion (प्याज)** — Nepal still imports heavily from India.\n\n📅 **Planting**: Oct-Nov (best for Terai)\n🌡️ **Temp**: 15-25°C\n🧪 **NPK**: 100:60:60 kg/ha\n💧 **Irrigation**: Light & frequent, stop 3 weeks before harvest\n⚠️ Watch for Purple Blotch and Thrips!";
    }
    if (lower.includes("cauliflower") || lower.includes("काउली") || lower.includes("kauli")) {
      return "🥦 **Cauliflower (काउली)** — winter vegetable, high market demand.\n\n📅 **Planting**: Aug-Oct\n🌡️ **Temp**: 15-22°C\n🧪 **NPK**: 120:80:60 kg/ha + Boron\n⚠️ **Issues**: Clubroot, Diamond Back Moth, Boron deficiency\n💡 Early varieties mature in 60-70 days!";
    }
    if (lower.includes("ginger") || lower.includes("अदुवा") || lower.includes("aduwa")) {
      return "🫚 **Ginger (अदुवा)** — Nepal is world's 3rd largest producer!\n\n📅 **Planting**: Feb-April\n🌡️ **Temp**: 19-28°C, high rainfall\n🧪 **Fertilizer**: Heavy organic matter + NPK 75:50:50 kg/ha\n⚠️ **Diseases**: Rhizome Rot (biggest threat!), Bacterial Wilt\n📈 Export potential to India & Bangladesh!";
    }
    if (lower.includes("cardamom") || lower.includes("अलैंची") || lower.includes("alaichi")) {
      return "🟤 **Large Cardamom (अलैंची)** — Nepal's top spice export!\n\n📅 **Planting**: May-July (shady, moist hills)\n🏔️ **Altitude**: 700-2000m best\n🧪 **Fertilizer**: Heavy organic, NPK 75:50:75 kg/ha\n⚠️ **Diseases**: Chirke & Furke virus (major threats!), Leaf Blight\n💰 NPR 2500-4500/kg — excellent cash crop!";
    }
    if (lower.includes("coffee") || lower.includes("कफी")) {
      return "☕ **Coffee (कफी)** — Nepal's specialty coffee is world-renowned!\n\n📅 **Planting**: June-August (shade-grown)\n🏔️ **Altitude**: 800-1600m for Arabica\n🌡️ **Temp**: 15-25°C ideal\n⏳ **Harvest**: 3-4 years to first crop\n💰 Premium export prices for Nepali specialty coffee!\n📍 Key regions: Gulmi, Palpa, Kavre, Sindhupalchok";
    }
    if (lower.includes("banana") || lower.includes("केरा") || lower.includes("kera")) {
      return "🍌 **Banana (केरा)** — year-round income potential.\n\n📅 **Planting**: June-August best\n🌡️ **Temp**: 25-35°C\n🧪 **NPK**: 200:100:400 g/plant/year\n💧 Heavy water needs, drip irrigation recommended\n⚠️ Watch for Panama Wilt and Sigatoka Leaf Spot\n📈 12-15 months from planting to harvest!";
    }
    if (lower.includes("mango") || lower.includes("आँप") || lower.includes("aap")) {
      return "🥭 **Mango (आँप)** — king of fruits, growing demand in Nepal.\n\n📅 **Planting**: July-September\n🌡️ **Temp**: 24-30°C\n🧪 **Fertilizer**: FYM 50kg + NPK 2:1:1 kg/tree/year\n⚠️ **Issues**: Mango Hopper, Powdery Mildew, Fruit Fly\n📍 Best varieties: Malda, Dashehari, Bombay, Amrapali";
    }
    if (lower.includes("tea") || lower.includes("चिया") || lower.includes("chiya")) {
      return "🍃 **Tea (चिया)** — Nepal's proud export from Ilam & Jhapa.\n\n📅 **Planting**: June-July & Oct-Nov\n🏔️ **Altitude**: 1000-2200m for Orthodox (premium)\n⏳ **First Plucking**: 3-4 years\n🧪 **NPK**: 120:60:80 kg/ha annually\n💰 Orthodox tea commands premium international prices!\n📍 Famous regions: Ilam, Dhankuta, Panchthar, Terhathum";
    }
    if (lower.includes("lentil") || lower.includes("दाल") || lower.includes("musuro")) {
      return "🫘 **Lentil (मुसुरो/दाल)** — Nepal's top pulse export.\n\n📅 **Planting**: October-November\n🌡️ **Temp**: 18-25°C\n🧪 **Fertilizer**: DAP 50 kg/ha at sowing\n💧 Minimal water, mostly rainfed\n⚠️ Watch for Rust and Wilt diseases\n📈 Nepal exports lentils to Bangladesh & India!";
    }
    if (lower.includes("ropani") || lower.includes("aana") || lower.includes("bigha") || lower.includes("kattha") || lower.includes("dhur") || lower.includes("hectare") || lower.includes("unit") || lower.includes("measure") || lower.includes("क्षेत्रफल")) {
      return "📐 **Nepal Land Measurement Units (क्षेत्रफल नाप्ने एकाइ)**\n\n🏔️ **Hill Region Units**:\n• 1 Ropani (रोपनी) = 16 Aana = 508.74 sq.m\n• 1 Aana (आना) = 4 Paisa = 31.80 sq.m\n• 1 Paisa (पैसा) = 4 Dam = 7.95 sq.m\n• 1 Dam (दाम) = 1.99 sq.m\n\n🌴 **Terai Region Units**:\n• 1 Bigha (बिघा) = 20 Kattha = 6772.63 sq.m\n• 1 Kattha (कट्ठा) = 20 Dhur = 338.63 sq.m\n• 1 Dhur (धुर) = 16.93 sq.m\n\n🌍 **International**:\n• 1 Hectare = 10,000 sq.m ≈ 19.66 Ropani ≈ 1.47 Bigha\n• 1 Acre = 4,047 sq.m ≈ 7.95 Ropani ≈ 0.60 Bigha\n\n💡 Use our Farm Profit Calculator to estimate per-unit yield!";
    }

    return sampleResponses.default;
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: Message = {
      id: Date.now(),
      type: "user",
      text: input,
      time: "Just now",
    };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const botMsg: Message = {
        id: Date.now() + 1,
        type: "bot",
        text: getResponse(input),
        time: "Just now",
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const toggleVoice = () => {
    if (!isListening) {
      setIsListening(true);
      setTimeout(() => {
        setIsListening(false);
        setInput("What diseases affect tomato crops in Nepal?");
      }, 2000);
    } else {
      setIsListening(false);
    }
  };

  return (
    <div className={cn(
      "flex flex-col",
      embedded ? "h-[500px] rounded-2xl border border-gray-200 dark:border-gray-800" : "h-screen"
    )}>
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-200 dark:border-gray-800 bg-green-50 dark:bg-green-950/30">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
          <Sprout className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Krishi AI Assistant</h3>
          <p className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            Online | नेपाली + English
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white dark:bg-gray-950">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={cn(
              "flex gap-3 animate-fade-up",
              msg.type === "user" ? "flex-row-reverse" : ""
            )}
          >
            <div className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0",
              msg.type === "bot"
                ? "bg-green-100 dark:bg-green-900"
                : "bg-blue-100 dark:bg-blue-900"
            )}>
              {msg.type === "bot"
                ? <Bot className="w-4 h-4 text-green-600 dark:text-green-400" />
                : <User className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              }
            </div>
            <div className={cn(
              "max-w-[80%] rounded-2xl px-4 py-3 text-sm",
              msg.type === "bot"
                ? "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-tl-sm"
                : "bg-green-600 text-white rounded-tr-sm"
            )}>
              <p className="whitespace-pre-wrap">{msg.text}</p>
              <p className={cn(
                "text-xs mt-1",
                msg.type === "bot" ? "text-gray-400" : "text-green-200"
              )}>
                {msg.time}
              </p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-3 animate-fade-up">
            <div className="w-8 h-8 rounded-lg bg-green-100 dark:bg-green-900 flex items-center justify-center">
              <Bot className="w-4 h-4 text-green-600" />
            </div>
            <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl rounded-tl-sm px-4 py-3">
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Suggestions */}
      <div className="px-4 py-2 flex gap-2 overflow-x-auto border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-950">
          {["रोग पहिचान", "Rice farming tips", "Tomato diseases", "Cardamom farming", "Ginger prices", "Weather today?", "Coffee cultivation"].map((suggestion, i) => (
          <button
            key={i}
            onClick={() => {
              setInput(suggestion);
              setTimeout(() => {
                const userMsg: Message = { id: Date.now(), type: "user", text: suggestion, time: "Just now" };
                setMessages(prev => [...prev, userMsg]);
                setIsTyping(true);
                setTimeout(() => {
                  const botMsg: Message = { id: Date.now() + 1, type: "bot", text: getResponse(suggestion), time: "Just now" };
                  setMessages(prev => [...prev, botMsg]);
                  setIsTyping(false);
                }, 1500);
              }, 100);
            }}
            className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-green-100 dark:hover:bg-green-900 hover:text-green-700 dark:hover:text-green-400 transition-colors"
          >
            {suggestion}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="p-3 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
        <div className="flex items-center gap-2">
          <button
            onClick={toggleVoice}
            className={cn(
              "p-2.5 rounded-xl transition-colors",
              isListening
                ? "bg-red-500 text-white animate-pulse"
                : "bg-gray-100 dark:bg-gray-800 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700"
            )}
          >
            <Mic className="w-5 h-5" />
          </button>
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type in English or नेपाली..."
            className="flex-1 input-field text-sm py-2.5"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="p-2.5 bg-green-600 text-white rounded-xl hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
