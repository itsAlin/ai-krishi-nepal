import { useMemo, useState, useEffect } from "react";
import { Heart, Stethoscope, Syringe, ClipboardList, Trash2, Plus, AlertTriangle, CheckCircle2 } from "lucide-react";
import { cn } from "../utils/cn";

interface Disease {
  id: string;
  name: string;
  ne: string;
  animals: string[];
  symptoms: string[];
  severity: "mild" | "moderate" | "severe";
  treatment: string[];
  prevention: string[];
  vetNeeded: boolean;
}

const DISEASES: Disease[] = [
  {
    id: "fmd", name: "Foot & Mouth Disease (FMD)", ne: "खुरेते रोग",
    animals: ["cow", "buffalo", "goat", "sheep", "pig"],
    symptoms: ["blisters-mouth", "blisters-feet", "drooling", "lameness", "fever", "low-appetite"],
    severity: "severe", vetNeeded: true,
    treatment: ["Isolate the animal immediately — highly contagious.", "Wash mouth with potassium permanganate solution (0.1%).", "Apply turmeric + mustard oil or antiseptic ointment on blisters.", "Give soft green fodder and clean water; keep animal warm.", "Report to nearest veterinary hospital for vaccination support."],
    prevention: ["Vaccinate every 6 months (FMD vaccine is government-subsidized).", "Restrict movement of new animals into the herd.", "Disinfect sheds regularly with phenyl or lime."],
  },
  {
    id: "hs", name: "Haemorrhagic Septicaemia", ne: "गलगण्ड / खोरेत",
    animals: ["cow", "buffalo", "goat"],
    symptoms: ["fever", "swollen-throat", "breathing-difficulty", "drooling", "sudden-death"],
    severity: "severe", vetNeeded: true,
    treatment: ["EMERGENCY — call a vet immediately, death can occur within hours.", "Inject streptomycin + penicillin (vet dose) early.", "Keep the animal calm; stress worsens breathing.", "Isolate the herd and vaccinate all healthy animals."],
    prevention: ["Annual HS vaccine before monsoon (Jestha-Ashar).", "Avoid over-stressing animals during transport.", "Keep sheds dry and well ventilated."],
  },
  {
    id: "mastitis", name: "Mastitis (Udder Infection)", ne: "थुनैला रोग",
    animals: ["cow", "buffalo", "goat"],
    symptoms: ["swollen-udder", "hot-udder", "blood-milk", "lumpy-milk", "fever", "low-milk"],
    severity: "moderate", vetNeeded: true,
    treatment: ["Milk out infected quarters completely and frequently (4-5 times/day).", "Do not mix infected milk with healthy milk — discard it.", "Warm water massage of the udder before milking.", "Vet-prescribed intramammary antibiotics after milking.", "Maintain strict hygiene — wash hands, udder and utensils."],
    prevention: ["Dip teats in disinfectant solution after every milking.", "Always milk with clean dry hands; strip first few streams.", "Keep the lying area dry and clean to reduce bacterial load.", "Ensure complete milking — no residual milk left in udder."],
  },
  {
    id: "ppr", name: "Goat Plague (PPR)", ne: "बाख्राको प्लेग",
    animals: ["goat", "sheep"],
    symptoms: ["fever", "nasal-discharge", "diarrhea", "mouth-sores", "low-appetite", "weakness"],
    severity: "severe", vetNeeded: true,
    treatment: ["Isolate sick animals; mortality is high in kids.", "No specific cure — supportive care is critical.", "Give oral rehydration solution (ORS) for diarrhea.", "Vet antibiotics to prevent secondary infection.", "Soft palatable feed and plenty of clean water."],
    prevention: ["PPR vaccine once — gives life-long immunity.", "Vaccinate kids at 3-4 months of age.", "Quarantine new goats for 21 days before mixing."],
  },
  {
    id: "newcastle", name: "Newcastle Disease (Ranikhet)", ne: "रानिखेत रोग",
    animals: ["chicken"],
    symptoms: ["twisted-neck", "green-droppings", "breathing-difficulty", "sudden-death", "low-appetite", "drop-egg"],
    severity: "severe", vetNeeded: false,
    treatment: ["No treatment — prevention by vaccination is the only way.", "Isolate and cull severely affected birds.", "Disinfect the coop thoroughly.", "Boost remaining flock with vitamins in water."],
    prevention: ["Vaccinate: Lasota at day 7 & 21, then every 2 months.", "R2B vaccine at 8-10 weeks and repeat twice yearly.", "Restrict visitors and wild birds from the poultry house."],
  },
  {
    id: "coccidiosis", name: "Coccidiosis", ne: "कक्सिडियोसिस",
    animals: ["chicken", "goat"],
    symptoms: ["bloody-droppings", "diarrhea", "weakness", "ruffled-feathers", "low-appetite"],
    severity: "moderate", vetNeeded: false,
    treatment: ["Give Amprolium in drinking water for 5-7 days.", "Provide vitamin K to control intestinal bleeding.", "Keep litter dry — moisture drives the parasite.", "Separate young from adult animals."],
    prevention: ["Use coccidiostat in feed for young birds/kids.", "Maintain dry, clean litter and rotate grazing.", "Avoid overcrowding — the biggest risk factor."],
  },
  {
    id: "worms", name: "Internal Worms / Parasites", ne: "जुका / परजीवी",
    animals: ["cow", "buffalo", "goat", "sheep", "pig", "chicken"],
    symptoms: ["weight-loss", "diarrhea", "rough-coat", "low-appetite", "weakness", "pale-gums"],
    severity: "mild", vetNeeded: false,
    treatment: ["Deworm with Albendazole or Ivermectin (dose by body weight).", "Repeat deworming after 21 days to catch hatched worms.", "Provide mineral mixture and balanced feed.", "Check feces at a vet lab to confirm worm type."],
    prevention: ["Deworm every 3-4 months on a schedule.", "Rotate grazing paddocks to break the parasite cycle.", "Do not graze on wet pasture early morning (larvae active)."],
  },
  {
    id: "lumpy", name: "Lumpy Skin Disease", ne: "लम्पी स्किन रोग",
    animals: ["cow", "buffalo"],
    symptoms: ["skin-lumps", "fever", "swollen-lymph", "low-appetite", "drop-milk"],
    severity: "severe", vetNeeded: true,
    treatment: ["Isolate the animal; spread by biting insects.", "Apply antiseptic/ neem oil on lumps; do not burst them.", "Vet antibiotics and anti-inflammatory for fever.", "Control flies and mosquitoes around the shed.", "Supportive feed and clean water."],
    prevention: ["LSD vaccine (goat pox vaccine used as proxy).", "Spray insect repellent — vectors are the main spread.", "Quarantine new cattle for 28 days."],
  },
  {
    id: "bloat", name: "Bloat (Gas Buildup)", ne: "पेट फुल्ने / डराउने",
    animals: ["cow", "buffalo", "goat", "sheep"],
    symptoms: ["swollen-belly", "breathing-difficulty", "restless", "sudden-death"],
    severity: "severe", vetNeeded: true,
    treatment: ["EMERGENCY — act fast, animal can suffocate.", "Pass a stomach tube to release gas if trained.", "Drench with 250-500 ml edible oil + warm water.", "Make the animal stand and walk; do not let it lie down.", "Call a vet — trocarization may be needed."],
    prevention: ["Avoid grazing on lush wet legume pasture (clover/berseem) on empty stomach.", "Feed dry roughage before turning out to green pasture.", "Introduce new feed gradually over 7-10 days."],
  },
  {
    id: "tick", name: "Tick & Skin Infestation", ne: "किर्ना / छाला रोग",
    animals: ["cow", "buffalo", "goat", "sheep", "pig", "chicken"],
    symptoms: ["itching", "hair-loss", "skin-lumps", "rough-coat", "restless"],
    severity: "mild", vetNeeded: false,
    treatment: ["Spray/dip with Cypermethrin or Amitraz solution (vet dose).", "Repeat after 14 days to kill newly hatched ticks.", "Treat the shed and cracks where ticks hide.", "Apply neem oil on affected skin patches."],
    prevention: ["Regular tick dip every 2-3 weeks in warm season.", "Keep the shed clean and plaster walls to remove hiding spots.", "Check animals after grazing in bushy areas."],
  },
];

const SYMPTOMS = [
  { id: "fever", label: "Fever", ne: "ज्वरो" },
  { id: "low-appetite", label: "Not eating", ne: "नखाने" },
  { id: "drooling", label: "Drooling", ne: "ख्वाँड खस्ने" },
  { id: "blisters-mouth", label: "Blisters in mouth", ne: "मुखमा फोका" },
  { id: "blisters-feet", label: "Blisters on feet", ne: "खुट्टामा फोका" },
  { id: "lameness", label: "Limping / lameness", ne: "ल्याङ्गो" },
  { id: "swollen-throat", label: "Swollen throat/neck", ne: "घाँटी सुन्निने" },
  { id: "breathing-difficulty", label: "Difficulty breathing", ne: "सास फेर्न गाह्रो" },
  { id: "nasal-discharge", label: "Nasal discharge", ne: "नाकबाट पानी" },
  { id: "diarrhea", label: "Diarrhea", ne: "पखाला" },
  { id: "bloody-droppings", label: "Bloody droppings", ne: "रगत मिसिएको दिसा" },
  { id: "mouth-sores", label: "Mouth sores", ne: "मुखमा घाउ" },
  { id: "swollen-udder", label: "Swollen udder", ne: "थुन सुन्निने" },
  { id: "hot-udder", label: "Hot/painful udder", ne: "तातो थुन" },
  { id: "blood-milk", label: "Blood in milk", ne: "दुधमा रगत" },
  { id: "lumpy-milk", label: "Lumpy/curdled milk", ne: "दुध गल्ने" },
  { id: "low-milk", label: "Reduced milk", ne: "दुध घट्ने" },
  { id: "drop-milk", label: "Sudden milk drop", ne: "अचानक दुध घट्नु" },
  { id: "drop-egg", label: "Drop in eggs", ne: "अण्डा घट्नु" },
  { id: "skin-lumps", label: "Lumps on skin", ne: "छालामा गाँठा" },
  { id: "swollen-lymph", label: "Swollen lymph nodes", ne: "लिम्फ सुन्निने" },
  { id: "swollen-belly", label: "Swollen belly", ne: "पेट फुल्नु" },
  { id: "twisted-neck", label: "Twisted neck", ne: "घाँटी बङ्गिने" },
  { id: "green-droppings", label: "Green droppings", ne: "हरियो दिसा" },
  { id: "ruffled-feathers", label: "Ruffled feathers", ne: "प्वाँख उठ्ने" },
  { id: "weight-loss", label: "Weight loss", ne: "दुब्लाउनु" },
  { id: "rough-coat", label: "Rough coat/skin", ne: "खस्रो छाला" },
  { id: "pale-gums", label: "Pale gums", ne: "फ्याउरो गिजा" },
  { id: "itching", label: "Itching/scratching", ne: "कोट्याइरहने" },
  { id: "hair-loss", label: "Hair loss", ne: "भुत्ला झर्ने" },
  { id: "weakness", label: "Weakness", ne: "कमजोरी" },
  { id: "restless", label: "Restless", ne: "छटपटी" },
  { id: "sudden-death", label: "Sudden death in herd", ne: "अचानक मर्नु" },
];

const ANIMALS = [
  { id: "cow", label: "Cow", ne: "गाई", emoji: "🐄" },
  { id: "buffalo", label: "Buffalo", ne: "भैंसी", emoji: "🐃" },
  { id: "goat", label: "Goat", ne: "बाख्रा", emoji: "🐐" },
  { id: "sheep", label: "Sheep", ne: "भेडा", emoji: "🐑" },
  { id: "chicken", label: "Chicken", ne: "कुखुरा", emoji: "🐔" },
  { id: "pig", label: "Pig", ne: "बंगुर", emoji: "🐖" },
];

interface HealthRecord {
  id: number;
  date: string;
  animal: string;
  tag: string;
  condition: string;
  action: string;
}

const LS_KEY = "krishi_livestock_records";

export default function LivestockAssistant() {
  const [animal, setAnimal] = useState("cow");
  const [selected, setSelected] = useState<string[]>([]);
  const [records, setRecords] = useState<HealthRecord[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ tag: "", condition: "", action: "" });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LS_KEY);
      if (saved) setRecords(JSON.parse(saved));
    } catch { /* ignore */ }
  }, []);

  const matches = useMemo(() => {
    const pool = DISEASES.filter(d => d.animals.includes(animal));
    if (selected.length === 0) return [];
    return pool
      .map(d => {
        const hit = d.symptoms.filter(s => selected.includes(s)).length;
        const score = (hit / Math.max(d.symptoms.length, 1)) * 55 + (hit / Math.max(selected.length, 1)) * 45;
        return { disease: d, hits: hit, score: Math.min(Math.round(score), 99) };
      })
      .filter(m => m.hits > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }, [animal, selected]);

  const toggle = (id: string) =>
    setSelected(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);

  const saveRecord = () => {
    if (!form.tag.trim() && !form.condition.trim()) return;
    const rec: HealthRecord = {
      id: Date.now(),
      date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
      animal: ANIMALS.find(a => a.id === animal)?.label || animal,
      tag: form.tag || "—",
      condition: form.condition || (matches[0]?.disease.name ?? "Check-up"),
      action: form.action || "Observation logged",
    };
    const next = [rec, ...records];
    setRecords(next);
    localStorage.setItem(LS_KEY, JSON.stringify(next));
    setForm({ tag: "", condition: "", action: "" });
    setShowForm(false);
  };

  const removeRecord = (id: number) => {
    const next = records.filter(r => r.id !== id);
    setRecords(next);
    localStorage.setItem(LS_KEY, JSON.stringify(next));
  };

  const availableSymptoms = SYMPTOMS.filter(s =>
    DISEASES.some(d => d.animals.includes(animal) && d.symptoms.includes(s.id))
  );

  return (
    <div className="grid lg:grid-cols-5 gap-6 items-start">
      {/* Left: animal + symptoms */}
      <div className="lg:col-span-2 space-y-5 lg:sticky lg:top-24">
        <div className="tool-panel p-5">
          <div className="flex items-center gap-2 mb-4">
            <Heart className="w-4 h-4 text-pink-600" />
            <h3 className="display text-base font-bold">Select Animal</h3>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {ANIMALS.map(a => (
              <button
                key={a.id}
                onClick={() => { setAnimal(a.id); setSelected([]); }}
                className={cn(
                  "rounded-lg border-2 p-3 text-center transition-all hover:-translate-y-0.5",
                  animal === a.id
                    ? "border-pink-500 bg-pink-50 dark:bg-pink-950/30 shadow-md"
                    : "border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-950/40 hover:border-gray-200"
                )}
              >
                <div className="text-2xl mb-1">{a.emoji}</div>
                <div className="text-xs font-semibold text-gray-900 dark:text-white">{a.label}</div>
                <div className="text-[10px] text-gray-400">{a.ne}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="tool-panel p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="display text-base font-bold flex items-center gap-2">
              <Stethoscope className="w-4 h-4 text-pink-600" /> Symptoms
            </h3>
            {selected.length > 0 && (
              <button onClick={() => setSelected([])} className="text-xs text-gray-400 hover:text-red-500">Clear</button>
            )}
          </div>
          <div className="flex flex-wrap gap-2 max-h-80 overflow-y-auto pr-1">
            {availableSymptoms.map(s => (
              <button
                key={s.id}
                onClick={() => toggle(s.id)}
                className={cn(
                  "text-xs px-3 py-1.5 rounded-lg border transition-all",
                  selected.includes(s.id)
                    ? "bg-pink-600 border-pink-600 text-white shadow-sm"
                    : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-pink-300"
                )}
              >
                {s.label} <span className="opacity-60">· {s.ne}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right: diagnosis */}
      <div className="lg:col-span-3 space-y-5">
        {selected.length === 0 ? (
          <div className="tool-panel p-12 text-center">
            <div className="text-5xl mb-4">🐄</div>
            <h3 className="display text-lg font-bold text-gray-900 dark:text-white mb-2">Select the symptoms you observe</h3>
            <p className="text-sm text-gray-500 max-w-sm mx-auto">
              The AI matches symptoms against {ANIMALS.find(a => a.id === animal)?.label} diseases and ranks the most likely cause with a confidence score.
            </p>
          </div>
        ) : matches.length === 0 ? (
          <div className="tool-panel p-8 text-center">
            <AlertTriangle className="w-10 h-10 text-amber-500 mx-auto mb-3" />
            <h3 className="display text-lg font-bold mb-1">No strong match found</h3>
            <p className="text-sm text-gray-500">Try selecting more symptoms, or consult a veterinarian for an on-site check.</p>
          </div>
        ) : (
          matches.map((m, idx) => (
            <div key={m.disease.id} className="tool-panel overflow-hidden grow-in" style={{ animationDelay: `${idx * 70}ms` }}>
              <div className={cn(
                "px-5 py-4 border-b flex items-center gap-3",
                m.disease.severity === "severe" && "bg-red-50 dark:bg-red-950/30 border-red-100 dark:border-red-900/50",
                m.disease.severity === "moderate" && "bg-amber-50 dark:bg-amber-950/30 border-amber-100 dark:border-amber-900/50",
                m.disease.severity === "mild" && "bg-green-50 dark:bg-green-950/30 border-green-100 dark:border-green-900/50",
              )}>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold text-gray-900 dark:text-white">{m.disease.name}</h3>
                    {idx === 0 && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-pink-600 text-white uppercase">Top match</span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500">{m.disease.ne} · {m.hits} of {selected.length} symptoms match</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="display text-2xl font-extrabold tabular-nums text-gray-900 dark:text-white">{m.score}%</div>
                  <div className="text-[10px] text-gray-400 uppercase tracking-wide">confidence</div>
                </div>
              </div>

              <div className="px-5 py-3 border-b border-gray-100 dark:border-gray-800 flex items-center gap-3 text-xs">
                <span className={cn(
                  "px-2 py-1 rounded font-semibold uppercase tracking-wide",
                  m.disease.severity === "severe" && "bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300",
                  m.disease.severity === "moderate" && "bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300",
                  m.disease.severity === "mild" && "bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300",
                )}>
                  {m.disease.severity}
                </span>
                <div className="flex-1 h-1.5 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                  <div className="h-full bg-pink-500 rounded-full transition-all duration-700" style={{ width: `${m.score}%` }} />
                </div>
                {m.disease.vetNeeded && (
                  <span className="text-red-600 dark:text-red-400 font-semibold flex items-center gap-1 flex-shrink-0">
                    <AlertTriangle className="w-3.5 h-3.5" /> Vet required
                  </span>
                )}
              </div>

              <div className="grid sm:grid-cols-2 gap-0 sm:divide-x divide-gray-100 dark:divide-gray-800">
                <div className="p-5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-2">
                    <Syringe className="w-3.5 h-3.5" /> Treatment
                  </h4>
                  <ul className="space-y-2">
                    {m.disease.treatment.map((t, i) => (
                      <li key={i} className="flex gap-2 text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                        <CheckCircle2 className="w-3.5 h-3.5 text-green-500 flex-shrink-0 mt-0.5" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-5 bg-gray-50/50 dark:bg-gray-950/30">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-2">
                    <ShieldIcon /> Prevention
                  </h4>
                  <ul className="space-y-2">
                    {m.disease.prevention.map((t, i) => (
                      <li key={i} className="flex gap-2 text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                        <span className="w-1 h-1 rounded-full bg-blue-500 flex-shrink-0 mt-1.5" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))
        )}

        {/* Health records */}
        <div className="tool-panel overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
            <h3 className="display text-base font-bold flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-indigo-600" /> Health Records
              <span className="text-xs font-normal text-gray-400">({records.length})</span>
            </h3>
            <button onClick={() => setShowForm(v => !v)} className="text-xs font-semibold text-green-600 dark:text-green-400 flex items-center gap-1 hover:underline">
              <Plus className="w-3.5 h-3.5" /> Add record
            </button>
          </div>

          {showForm && (
            <div className="p-5 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-950/30 space-y-3 grow-in">
              <div className="grid sm:grid-cols-3 gap-3">
                <input className="tool-input" placeholder="Animal tag / ID" value={form.tag} onChange={e => setForm({ ...form, tag: e.target.value })} />
                <input className="tool-input" placeholder="Condition" value={form.condition} onChange={e => setForm({ ...form, condition: e.target.value })} />
                <input className="tool-input" placeholder="Action taken" value={form.action} onChange={e => setForm({ ...form, action: e.target.value })} />
              </div>
              <div className="flex gap-2">
                <button onClick={saveRecord} className="btn-primary text-xs py-2 px-4">Save Record</button>
                <button onClick={() => setShowForm(false)} className="btn-outline text-xs py-2 px-4">Cancel</button>
              </div>
            </div>
          )}

          {records.length === 0 ? (
            <div className="p-8 text-center text-sm text-gray-400">No records yet. Add vaccination, treatment and check-up history.</div>
          ) : (
            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {records.map(r => (
                <div key={r.id} className="px-5 py-3.5 flex items-center gap-4 hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors">
                  <div className="w-9 h-9 rounded-lg bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center flex-shrink-0">
                    {ANIMALS.find(a => a.label === r.animal)?.emoji || "🐄"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {r.condition} <span className="text-gray-400 font-normal">· {r.tag}</span>
                    </p>
                    <p className="text-xs text-gray-500 truncate">{r.animal} · {r.action} · {r.date}</p>
                  </div>
                  <button onClick={() => removeRecord(r.id)} className="text-gray-300 hover:text-red-500 transition-colors flex-shrink-0">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ShieldIcon() {
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}
