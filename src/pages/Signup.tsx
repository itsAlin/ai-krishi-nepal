import { Link, useNavigate } from "react-router-dom";
import {
  Sprout, Mail, Lock, User, Eye, EyeOff, ArrowRight, AlertCircle,
  Phone, MapPin, Ruler, Leaf, UserPlus
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { useAuth } from "../contexts/AuthContext";

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  farmSize: string;
  farmSizeUnit: string;
  primaryCrop: string;
  password: string;
  confirmPassword: string;
  agreeToTerms: boolean;
}

const INITIAL: FormData = {
  fullName: "",
  email: "",
  phone: "",
  location: "",
  farmSize: "",
  farmSizeUnit: "ropani",
  primaryCrop: "",
  password: "",
  confirmPassword: "",
  agreeToTerms: false,
};

const NEPAL_DISTRICTS = [
  "Select your district",
  "Kathmandu", "Lalitpur", "Bhaktapur", "Kavrepalanchok", "Sindhupalchok", "Dhading",
  "Chitwan", "Makwanpur", "Nawalparasi", "Rupandehi", "Dang", "Banke", "Bardiya",
  "Kaski", "Syangja", "Tanahun", "Gorkha", "Lamjung", "Baglung",
  "Morang", "Sunsari", "Jhapa", "Ilam", "Dharan", "Saptari",
  "Parsa", "Bara", "Rautahat", "Sarlahi", "Mahottari", "Dhanusha",
  "Surkhet", "Dailekh", "Kailali", "Kanchanpur", "Doti", "Dadeldhura",
  "Other",
];

export default function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [formData, setFormData] = useState<FormData>(INITIAL);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState(1); // Multi-step: 1=account, 2=farm details

  const update = (field: keyof FormData, value: string | boolean) => {
    setFormData(p => ({ ...p, [field]: value }));
    setErrors(p => ({ ...p, [field]: "" }));
  };

  const validateStep1 = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Name must be at least 2 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[+\d]{7,15}$/.test(formData.phone.replace(/[\s-]/g, ""))) {
      newErrors.phone = "Please enter a valid phone number";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    } else if (!/[A-Z]/.test(formData.password)) {
      newErrors.password = "Include at least one uppercase letter";
    } else if (!/[0-9]/.test(formData.password)) {
      newErrors.password = "Include at least one number";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = "You must agree to the terms";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError("");

    if (step === 1) {
      if (validateStep1()) setStep(2);
      return;
    }

    setIsSubmitting(true);
    const result = await signup({
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      location: formData.location,
      farmSize: formData.farmSize,
      farmSizeUnit: formData.farmSizeUnit,
      primaryCrop: formData.primaryCrop,
      password: formData.password,
    });
    setIsSubmitting(false);

    if (result.success) {
      navigate("/dashboard");
    } else {
      setServerError(result.error || "Signup failed. Please try again.");
    }
  };

  const getPasswordStrength = (): { label: string; color: string; width: string } => {
    const p = formData.password;
    if (!p) return { label: "", color: "bg-gray-200", width: "0%" };
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    if (p.length >= 12) score++;

    if (score <= 1) return { label: "Weak", color: "bg-red-500", width: "25%" };
    if (score <= 2) return { label: "Fair", color: "bg-orange-500", width: "50%" };
    if (score <= 3) return { label: "Good", color: "bg-yellow-500", width: "75%" };
    return { label: "Strong", color: "bg-green-500", width: "100%" };
  };

  const strength = getPasswordStrength();

  return (
    <div className="min-h-screen flex bg-white dark:bg-gray-950">
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8">
        <div className="w-full max-w-md">
          <Link to="/" className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-500/25">
              <Sprout className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-sm font-bold text-gray-900 dark:text-white leading-tight">KRISHI NEPAL</div>
              <div className="text-xs font-semibold text-green-600 dark:text-green-400 leading-tight">HUB AI</div>
            </div>
          </Link>

          {/* Step indicator */}
          <div className="flex items-center gap-2 mb-8">
            {[1, 2].map(s => (
              <div key={s} className="flex items-center gap-2 flex-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                  step >= s ? "bg-green-600 text-white" : "bg-gray-200 dark:bg-gray-700 text-gray-500"
                }`}>
                  {step > s ? "✓" : s}
                </div>
                <div className={`text-sm font-medium ${step >= s ? "text-green-600 dark:text-green-400" : "text-gray-400"}`}>
                  {s === 1 ? "Account" : "Farm Info"}
                </div>
                {s < 2 && <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />}
              </div>
            ))}
          </div>

          {serverError && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm flex items-center gap-2 animate-fade-up">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            {step === 1 && (
              <div className="space-y-5 animate-fade-up">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Create your account</h1>
                <p className="text-gray-500 mb-2">Start your AI-powered farming journey today</p>

                {/* Full Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Full Name *</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={e => update("fullName", e.target.value)}
                      className={`input-field pl-11 ${errors.fullName ? "ring-2 ring-red-500 border-red-500" : ""}`}
                      placeholder="e.g. Ram Bahadur Thapa"
                      autoComplete="name"
                    />
                  </div>
                  {errors.fullName && <p className="mt-1.5 text-xs text-red-600 dark:text-red-400 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.fullName}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email Address *</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={e => update("email", e.target.value)}
                      className={`input-field pl-11 ${errors.email ? "ring-2 ring-red-500 border-red-500" : ""}`}
                      placeholder="your@email.com"
                      autoComplete="email"
                    />
                  </div>
                  {errors.email && <p className="mt-1.5 text-xs text-red-600 dark:text-red-400 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.email}</p>}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Phone Number *</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={e => update("phone", e.target.value)}
                      className={`input-field pl-11 ${errors.phone ? "ring-2 ring-red-500 border-red-500" : ""}`}
                      placeholder="+977-98XXXXXXXX"
                      autoComplete="tel"
                    />
                  </div>
                  {errors.phone && <p className="mt-1.5 text-xs text-red-600 dark:text-red-400 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.phone}</p>}
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Password *</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={e => update("password", e.target.value)}
                      className={`input-field pl-11 pr-11 ${errors.password ? "ring-2 ring-red-500 border-red-500" : ""}`}
                      placeholder="Min. 8 characters"
                      autoComplete="new-password"
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600" tabIndex={-1}>
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.password && <p className="mt-1.5 text-xs text-red-600 dark:text-red-400 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.password}</p>}
                  {formData.password && !errors.password && (
                    <div className="mt-2">
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                        <div className={`h-1.5 rounded-full transition-all ${strength.color}`} style={{ width: strength.width }} />
                      </div>
                      <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                        Password strength: <span className="font-medium">{strength.label}</span>
                      </p>
                    </div>
                  )}
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Confirm Password *</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type={showConfirm ? "text" : "password"}
                      value={formData.confirmPassword}
                      onChange={e => update("confirmPassword", e.target.value)}
                      className={`input-field pl-11 pr-11 ${errors.confirmPassword ? "ring-2 ring-red-500 border-red-500" : ""}`}
                      placeholder="Re-enter password"
                      autoComplete="new-password"
                    />
                    <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600" tabIndex={-1}>
                      {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.confirmPassword && <p className="mt-1.5 text-xs text-red-600 dark:text-red-400 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.confirmPassword}</p>}
                </div>

                {/* Terms */}
                <div>
                  <label className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={formData.agreeToTerms}
                      onChange={e => update("agreeToTerms", e.target.checked)}
                      className="mt-0.5 rounded border-gray-300 text-green-600 focus:ring-green-500"
                    />
                    <span>
                      I agree to the{" "}
                      <Link to="#" className="text-green-600 dark:text-green-400 hover:underline">Terms of Service</Link>
                      {" "}and{" "}
                      <Link to="#" className="text-green-600 dark:text-green-400 hover:underline">Privacy Policy</Link>
                    </span>
                  </label>
                  {errors.agreeToTerms && <p className="mt-1.5 text-xs text-red-600 dark:text-red-400 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.agreeToTerms}</p>}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5 animate-fade-up">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Tell us about your farm</h1>
                <p className="text-gray-500 mb-2">This helps us personalize your experience (optional)</p>

                {/* Location */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">District / Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <select
                      value={formData.location}
                      onChange={e => update("location", e.target.value)}
                      className="input-field pl-11 appearance-none"
                    >
                      {NEPAL_DISTRICTS.map(d => (
                        <option key={d} value={d === "Select your district" ? "" : d}>{d}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Farm Size */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Farm Size (क्षेत्रफल)
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Ruler className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 z-10" />
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={formData.farmSize}
                        onChange={e => update("farmSize", e.target.value)}
                        className="input-field pl-11"
                        placeholder="e.g. 5"
                      />
                    </div>
                    <select
                      value={formData.farmSizeUnit}
                      onChange={e => update("farmSizeUnit", e.target.value)}
                      className="input-field w-auto min-w-[130px] appearance-none cursor-pointer"
                    >
                      <option value="dhur">Dhur (धुर)</option>
                      <option value="kattha">Kattha (कट्ठा)</option>
                      <option value="bigha">Bigha (बिघा)</option>
                      <option value="ropani">Ropani (रोपनी)</option>
                      <option value="aana">Aana (आना)</option>
                      <option value="paisa">Paisa (पैसा)</option>
                      <option value="dam">Dam (दाम)</option>
                      <option value="hectare">Hectare (हेक्टर)</option>
                      <option value="acre">Acre (एकर)</option>
                      <option value="sqmeter">Sq. Meter (वर्ग मि.)</option>
                    </select>
                  </div>
                  {/* Unit conversion hint */}
                  <p className="text-xs text-gray-400 mt-1.5">
                    {formData.farmSizeUnit === "ropani" && "1 Ropani = 16 Aana = 508.74 sq.m"}
                    {formData.farmSizeUnit === "aana" && "1 Aana = 4 Paisa = 31.80 sq.m"}
                    {formData.farmSizeUnit === "paisa" && "1 Paisa = 4 Dam = 7.95 sq.m"}
                    {formData.farmSizeUnit === "dam" && "1 Dam = 1.99 sq.m"}
                    {formData.farmSizeUnit === "bigha" && "1 Bigha = 20 Kattha = 6772.63 sq.m"}
                    {formData.farmSizeUnit === "kattha" && "1 Kattha = 20 Dhur = 338.63 sq.m"}
                    {formData.farmSizeUnit === "dhur" && "1 Dhur = 16.93 sq.m"}
                    {formData.farmSizeUnit === "hectare" && "1 Hectare = 10,000 sq.m ≈ 19.66 Ropani"}
                    {formData.farmSizeUnit === "acre" && "1 Acre = 4,047 sq.m ≈ 7.95 Ropani"}
                    {formData.farmSizeUnit === "sqmeter" && "1 Ropani = 508.74 sq.m"}
                  </p>
                </div>

                {/* Primary Crop */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Primary Crop</label>
                  <div className="relative">
                    <Leaf className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <select
                      value={formData.primaryCrop}
                      onChange={e => update("primaryCrop", e.target.value)}
                      className="input-field pl-11 appearance-none"
                    >
                      <option value="">Select your primary crop</option>
                      <optgroup label="Cereals (अन्नबाली)">
                        <option value="rice">Rice / Paddy (धान)</option>
                        <option value="maize">Maize / Corn (मकै)</option>
                        <option value="wheat">Wheat (गहुँ)</option>
                        <option value="barley">Barley (जौ)</option>
                        <option value="millet">Finger Millet (कोदो)</option>
                        <option value="buckwheat">Buckwheat (फापर)</option>
                        <option value="sorghum">Sorghum (जुनार)</option>
                      </optgroup>
                      <optgroup label="Pulses & Legumes (दलहन)">
                        <option value="lentil">Lentil (मुसुरो/दाल)</option>
                        <option value="chickpea">Chickpea (चना)</option>
                        <option value="blackgram">Black Gram (मास)</option>
                        <option value="soybean">Soybean (भटमास)</option>
                        <option value="pigeonpea">Pigeon Pea (रहर)</option>
                        <option value="mungbean">Mung Bean (मुगी)</option>
                        <option value="cowpea">Cowpea (बोडी)</option>
                        <option value="peas">Peas (केराउ)</option>
                        <option value="groundnut">Groundnut (बदाम)</option>
                      </optgroup>
                      <optgroup label="Oilseeds (तेलहन)">
                        <option value="mustard">Mustard / Rapeseed (तोरी)</option>
                        <option value="sunflower">Sunflower (सूर्यमुखी)</option>
                        <option value="sesame">Sesame (तिल)</option>
                        <option value="linseed">Linseed (अलसी)</option>
                      </optgroup>
                      <optgroup label="Vegetables (तरकारी)">
                        <option value="tomato">Tomato (गोलभेडा)</option>
                        <option value="potato">Potato (आलु)</option>
                        <option value="onion">Onion (प्याज)</option>
                        <option value="cauliflower">Cauliflower (काउली)</option>
                        <option value="cabbage">Cabbage (बन्दा)</option>
                        <option value="broccoli">Broccoli (ब्रोकाउली)</option>
                        <option value="spinach">Spinach (पालुङ्गो)</option>
                        <option value="fenugreek">Fenugreek (मेथी)</option>
                        <option value="radish">Radish (मूला)</option>
                        <option value="carrot">Carrot (गाजर)</option>
                        <option value="brinjal">Brinjal / Eggplant (भन्टा)</option>
                        <option value="chili">Chili Pepper (खुर्सानी)</option>
                        <option value="capsicum">Capsicum / Bell Pepper (भेडेखुर्सानी)</option>
                        <option value="okra">Okra / Ladyfinger (भिन्डी)</option>
                        <option value="cucumber">Cucumber (काँक्रो)</option>
                        <option value="pumpkin">Pumpkin (फर्सी)</option>
                        <option value="bottlegourd">Bottle Gourd (लौका)</option>
                        <option value="bittergourd">Bitter Gourd (तिते करेला)</option>
                        <option value="spongegourd">Sponge Gourd (पाटे घिरौंला)</option>
                        <option value="squash">Squash / Zucchini (स्क्वास)</option>
                        <option value="garlic">Garlic (लसुन)</option>
                        <option value="coriander">Coriander Leaf (धनियाँ)</option>
                        <option value="lettuce">Lettuce (लेटुस)</option>
                      </optgroup>
                      <optgroup label="Fruits (फलफूल)">
                        <option value="banana">Banana (केरा)</option>
                        <option value="mango">Mango (आँप)</option>
                        <option value="apple">Apple (स्याउ)</option>
                        <option value="orange">Orange / Mandarin (सुन्तला)</option>
                        <option value="lemon">Lemon / Lime (कागती/निबुवा)</option>
                        <option value="pineapple">Pineapple (भुईकटहर)</option>
                        <option value="papaya">Papaya (मेवा)</option>
                        <option value="guava">Guava (अम्बा)</option>
                        <option value="pomegranate">Pomegranate (अनार)</option>
                        <option value="litchi">Litchi (लिच्ची)</option>
                        <option value="jackfruit">Jackfruit (रुख कटहर)</option>
                        <option value="watermelon">Watermelon (तरबुजा)</option>
                        <option value="peach">Peach (आरु)</option>
                        <option value="pear">Pear (नास्पाती)</option>
                        <option value="plum">Plum (आलुबखडा)</option>
                        <option value="kiwi">Kiwi (किवी)</option>
                        <option value="avocado">Avocado (एभोकाडो)</option>
                        <option value="dragonfruit">Dragon Fruit (ड्रागन फ्रुट)</option>
                      </optgroup>
                      <optgroup label="Cash & Industrial Crops (नगदेबाली)">
                        <option value="sugarcane">Sugarcane (उखु)</option>
                        <option value="tea">Tea (चिया)</option>
                        <option value="coffee">Coffee (कफी)</option>
                        <option value="cardamom">Large Cardamom (अलैंची)</option>
                        <option value="ginger">Ginger (अदुवा)</option>
                        <option value="turmeric">Turmeric (बेसार)</option>
                        <option value="tobacco">Tobacco (सुर्ती)</option>
                        <option value="jute">Jute (पटुवा)</option>
                        <option value="cotton">Cotton (कपास)</option>
                        <option value="rubber">Rubber (रबर)</option>
                        <option value="cinnamon">Cinnamon (दालचिनी)</option>
                        <option value="blackpepper">Black Pepper (मरिच)</option>
                      </optgroup>
                      <optgroup label="Flowers & Horticulture (फूल तथा बगैंचा)">
                        <option value="rose">Rose (गुलाफ)</option>
                        <option value="marigold">Marigold (सयपत्री)</option>
                        <option value="gladiolus">Gladiolus (ग्लाडियोलस)</option>
                        <option value="orchid">Orchid (सुनगाभा)</option>
                        <option value="chrysanthemum">Chrysanthemum (गोदावरी)</option>
                        <option value="nursery">Nursery Plants (नर्सरी बिरुवा)</option>
                        <option value="mushroom">Mushroom (च्याउ)</option>
                      </optgroup>
                      <optgroup label="Livestock & Dairy (पशुपालन)">
                        <option value="dairy-cow">Dairy - Cow (दुधालु गाई)</option>
                        <option value="dairy-buffalo">Dairy - Buffalo (दुधालु भैंसी)</option>
                        <option value="goat">Goat Farming (बाख्रा पालन)</option>
                        <option value="sheep">Sheep Farming (भेडा पालन)</option>
                        <option value="poultry-broiler">Poultry - Broiler (कुखुरा-मासु)</option>
                        <option value="poultry-layer">Poultry - Layer (कुखुरा-अण्डा)</option>
                        <option value="pig">Pig Farming (बंगुर पालन)</option>
                        <option value="fish">Fish Farming (माछा पालन)</option>
                        <option value="beekeeping">Bee Keeping (मौरी पालन)</option>
                        <option value="sericulture">Sericulture / Silk (रेशम कीरा)</option>
                      </optgroup>
                      <option value="other">Other / Multiple Crops</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex gap-3 mt-6">
              {step === 2 && (
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="btn-outline flex-1 justify-center flex items-center gap-2"
                >
                  Back
                </button>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary flex-1 justify-center flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                    Creating account...
                  </>
                ) : step === 1 ? (
                  <>
                    Continue <ArrowRight className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    <UserPlus className="w-4 h-4" /> Create Free Account
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">
              Already have an account?{" "}
              <Link to="/login" className="text-green-600 dark:text-green-400 font-medium hover:underline">
                Sign in
              </Link>
            </p>
          </div>

          <div className="mt-6 p-4 rounded-xl bg-green-50 dark:bg-green-950/30 border border-green-100 dark:border-green-900/50 text-center">
            <p className="text-xs text-green-800 dark:text-green-300 font-medium">
              🎉 All 8 AI tools are already free — no account needed. An account just lets you save reports, disease history and chat logs.
            </p>
          </div>
        </div>
      </div>

      {/* Right - Decorative */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700 items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 50% 50%, #fff 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <div className="relative text-center text-white p-12">
          <div className="text-6xl mb-6">🌾</div>
          <h2 className="display text-3xl font-extrabold mb-4">Everything, Always Free</h2>
          <div className="space-y-3 text-green-100 text-sm">
            {["Unlimited AI disease scans", "Unlimited chatbot questions + voice", "Full 7-day forecasts for 30 districts", "All 39 crop prices from 15 markets", "Livestock health log & crop calendars"].map((feat, i) => (
              <div key={i} className="flex items-center gap-2 justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-green-300" />
                {feat}
              </div>
            ))}
          </div>
          <p className="text-xs text-green-200/70 mt-6 max-w-xs mx-auto">
            An account is optional — it only saves your history so you can pick up where you left off.
          </p>
        </div>
      </div>
    </div>
  );
}
