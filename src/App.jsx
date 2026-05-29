import { useState, useEffect, useRef } from "react";

// ─── EmailJS config ───────────────────────────────────────────────
const EMAILJS_SERVICE_ID  = "YOUR_SERVICE_ID";   // from emailjs.com
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";  // from emailjs.com
const EMAILJS_PUBLIC_KEY  = "YOUR_PUBLIC_KEY";   // from emailjs.com
const OWNER_EMAIL         = "maxialab@yahoo.com";
// ─────────────────────────────────────────────────────────────────

const TIMES = [
  { value: "17:00", label: "5:00 PM — we eating with the retirees" },
  { value: "18:00", label: "6:00 PM — this is the right answer tbh" },
  { value: "19:00", label: "7:00 PM — you're making me hungry already" },
  { value: "20:00", label: "8:00 PM — we eating dinner or breakfast?" },
  { value: "21:00", label: "9:00 PM — late night fun run 🌙" },
];

const FOODS = [
  { id: "pizza",   emoji: "🍕", label: "Pizza"   },
  { id: "sushi",   emoji: "🍱", label: "Sushi"   },
  { id: "burgers", emoji: "🍔", label: "Burgers" },
  { id: "pasta",   emoji: "🍝", label: "Pasta"   },
  { id: "tacos",   emoji: "🌮", label: "Tacos"   },
  { id: "ramen",   emoji: "🍜", label: "Ramen"   },
];

/* ── Floating hearts background ── */
function FloatingHearts() {
  const hearts = Array.from({ length: 12 }, (_, i) => i);
  return (
    <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:0, overflow:"hidden" }}>
      {hearts.map((i) => (
        <div key={i} style={{
          position:"absolute",
          left:`${Math.random()*100}%`,
          top:`${Math.random()*100}%`,
          fontSize:`${10+Math.random()*14}px`,
          opacity:0.15+Math.random()*0.2,
          animation:`floatHeart ${4+Math.random()*6}s ease-in-out infinite`,
          animationDelay:`${Math.random()*4}s`,
          color:"#e0547a",
        }}>
          {i%3===0?"💗":i%3===1?"🤍":"💕"}
        </div>
      ))}
    </div>
  );
}

/* ── Heart progress bar ── */
function HeartProgress({ step }) {
  const progressSteps = ["ask","when","food","done"];
  const progressIndex  = progressSteps.indexOf(step);
  return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:0, marginBottom:32 }}>
      {progressSteps.map((s,i) => (
        <div key={s} style={{ display:"flex", alignItems:"center" }}>
          <span style={{ fontSize:20, filter:i<=progressIndex?"none":"grayscale(1)", opacity:i<=progressIndex?1:0.4, transition:"all 0.4s" }}>
            {i<=progressIndex?"💗":"🩶"}
          </span>
          {i < progressSteps.length-1 && (
            <div style={{ width:32, height:2, background:i<progressIndex?"#e0547a":"#ddd", transition:"background 0.4s", margin:"0 2px" }} />
          )}
        </div>
      ))}
    </div>
  );
}

/* ── Step 1: Ask ── */
function AskStep({ onYes }) {
  const [noPos, setNoPos] = useState({ x:0, y:0 });
  const moveNo = () => setNoPos({ x:(Math.random()-0.5)*260, y:(Math.random()-0.5)*180 });
  return (
    <div style={{ textAlign:"center", padding:"0 24px", position:"relative", zIndex:1 }}>
      <div style={{ fontSize:72, marginBottom:16 }}>💌</div>
      <h1 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:"clamp(2rem,8vw,3rem)", color:"#c0394f", fontWeight:700, lineHeight:1.2, margin:"0 0 40px" }}>
        Will you go on a<br/>date with me?
      </h1>
      <div style={{ position:"relative", display:"inline-block", minHeight:100, minWidth:240 }}>
        <button onClick={onYes} style={{ background:"linear-gradient(135deg,#e0547a,#c0394f)", color:"white", border:"none", borderRadius:50, padding:"16px 40px", fontSize:18, fontFamily:"'Playfair Display',serif", cursor:"pointer", boxShadow:"0 6px 24px rgba(192,57,79,.35)", position:"relative", zIndex:2 }}>
          Yes 💞
        </button>
        <button onMouseEnter={moveNo} onClick={moveNo} style={{ background:"white", color:"#999", border:"1.5px solid #ddd", borderRadius:50, padding:"12px 28px", fontSize:16, fontFamily:"'Playfair Display',serif", cursor:"pointer", position:"absolute", right:-80, top:8, transform:`translate(${noPos.x}px,${noPos.y}px)`, transition:"transform 0.3s cubic-bezier(.34,1.56,.64,1)", zIndex:2 }}>
          No
        </button>
      </div>
    </div>
  );
}

/* ── Step 2: Yes! ── */
function YesStep({ onNext }) {
  const [show, setShow] = useState(false);
  useEffect(() => { setTimeout(()=>setShow(true),100); }, []);
  return (
    <div style={{ textAlign:"center", padding:"0 24px", position:"relative", zIndex:1, opacity:show?1:0, transform:show?"scale(1)":"scale(0.9)", transition:"all 0.5s cubic-bezier(.34,1.56,.64,1)" }}>
      <div style={{ fontSize:64, marginBottom:16, animation:"wiggle 0.6s ease 0.3s both" }}>🎉</div>
      <h1 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:"clamp(1.8rem,7vw,2.8rem)", color:"#c0394f", fontWeight:700, lineHeight:1.2, margin:"0 0 12px" }}>
        HUH?? you said yes?? 🫢
      </h1>
      <p style={{ color:"#888", fontSize:16, fontFamily:"Georgia,serif", fontStyle:"italic", margin:"0 0 36px" }}>
        okay i need a minute to process this
      </p>
      <button onClick={onNext} style={{ background:"linear-gradient(135deg,#e0547a,#c0394f)", color:"white", border:"none", borderRadius:50, padding:"16px 36px", fontSize:17, fontFamily:"'Playfair Display',serif", cursor:"pointer", boxShadow:"0 6px 24px rgba(192,57,79,.35)" }}>
        okay okay! →
      </button>
    </div>
  );
}

/* ── Step 3: When ── */
function WhenStep({ onNext }) {
  const [date, setDate] = useState(()=>new Date().toISOString().split("T")[0]);
  const [time, setTime] = useState("");
  const [open, setOpen] = useState(false);
  const dropRef = useRef(null);
  useEffect(() => {
    const h = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  const selectedTime = TIMES.find((t)=>t.value===time);
  return (
    <div style={{ textAlign:"center", padding:"0 16px", position:"relative", zIndex:1, width:"100%" }}>
      <HeartProgress step="when" />
      <div style={{ background:"white", borderRadius:20, padding:"28px 24px", boxShadow:"0 4px 40px rgba(192,57,79,.08)", maxWidth:420, margin:"0 auto" }}>
        <div style={{ fontSize:28, marginBottom:8 }}>📒🐾</div>
        <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(1.6rem,6vw,2.2rem)", color:"#c0394f", margin:"0 0 24px", fontWeight:700 }}>
          So... when are you free?
        </h2>
        <label style={{ display:"block", textAlign:"left", fontSize:13, color:"#888", marginBottom:6, fontFamily:"Georgia,serif" }}>Pick a Day ✨</label>
        <div style={{ position:"relative", marginBottom:20 }}>
          <input type="date" value={date} onChange={(e)=>setDate(e.target.value)} style={{ width:"100%", border:"1.5px solid #eee", borderRadius:10, padding:"12px 40px 12px 14px", fontSize:15, fontFamily:"Georgia,serif", color:"#333", background:"white", outline:"none", boxSizing:"border-box", cursor:"pointer" }} />
          <span style={{ position:"absolute", right:14, top:"50%", transform:"translateY(-50%)", fontSize:16 }}>📅</span>
        </div>
        <label style={{ display:"block", textAlign:"left", fontSize:13, color:"#888", marginBottom:6, fontFamily:"Georgia,serif" }}>What Time? 😋</label>
        <div ref={dropRef} style={{ position:"relative", marginBottom:28 }}>
          <div onClick={()=>setOpen(!open)} style={{ border:"1.5px solid #eee", borderRadius:10, padding:"12px 40px 12px 14px", fontSize:14, fontFamily:"Georgia,serif", color:selectedTime?"#333":"#aaa", background:"white", cursor:"pointer", textAlign:"left", userSelect:"none", position:"relative" }}>
            {selectedTime?selectedTime.label:"Select a time..."}
            <span style={{ position:"absolute", right:14, top:"50%", transform:`translateY(-50%) rotate(${open?180:0}deg)`, transition:"transform 0.2s", fontSize:14 }}>▾</span>
          </div>
          {open && (
            <div style={{ position:"absolute", top:"calc(100% + 4px)", left:0, right:0, background:"white", border:"1.5px solid #eee", borderRadius:10, zIndex:100, boxShadow:"0 8px 32px rgba(0,0,0,.1)", overflow:"hidden" }}>
              {TIMES.map((t)=>(
                <div key={t.value} onClick={()=>{setTime(t.value);setOpen(false);}} style={{ padding:"12px 14px", fontSize:14, fontFamily:"Georgia,serif", color:t.value===time?"#c0394f":"#333", background:t.value===time?"#fff5f7":"white", cursor:"pointer", borderBottom:"1px solid #f5f5f5" }}>
                  {t.label}
                </div>
              ))}
            </div>
          )}
        </div>
        <button onClick={()=>date&&time&&onNext({date,time})} disabled={!date||!time} style={{ background:date&&time?"linear-gradient(135deg,#e0547a,#c0394f)":"#eee", color:date&&time?"white":"#bbb", border:"none", borderRadius:50, padding:"15px 36px", fontSize:16, fontFamily:"'Playfair Display',serif", cursor:date&&time?"pointer":"not-allowed", boxShadow:date&&time?"0 6px 24px rgba(192,57,79,.3)":"none", transition:"all 0.3s" }}>
          next! →
        </button>
      </div>
    </div>
  );
}

/* ── Step 4: Food ── */
function FoodStep({ onNext }) {
  const [selected, setSelected] = useState([]);
  const toggle = (id) => setSelected((p)=>p.includes(id)?p.filter((x)=>x!==id):[...p,id]);
  return (
    <div style={{ textAlign:"center", padding:"0 16px", position:"relative", zIndex:1, width:"100%" }}>
      <HeartProgress step="food" />
      <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(1.6rem,6vw,2.2rem)", color:"#c0394f", margin:"0 0 6px", fontWeight:700 }}>
        What are we feeling? 🍽️✨
      </h2>
      <p style={{ color:"#aaa", fontSize:13, fontFamily:"Georgia,serif", fontStyle:"italic", margin:"0 0 24px" }}>
        (you can pick more than one btw)
      </p>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, maxWidth:420, margin:"0 auto 28px" }}>
        {FOODS.map((food)=>{
          const sel=selected.includes(food.id);
          return (
            <div key={food.id} onClick={()=>toggle(food.id)} style={{ background:sel?"#fff0f3":"white", border:sel?"2px solid #e0547a":"2px solid #f0f0f0", borderRadius:16, padding:"16px 8px", cursor:"pointer", transition:"all 0.2s cubic-bezier(.34,1.56,.64,1)", transform:sel?"scale(1.05)":"scale(1)", boxShadow:sel?"0 4px 20px rgba(192,57,79,.18)":"0 2px 8px rgba(0,0,0,.04)" }}>
              <div style={{ fontSize:36, marginBottom:6 }}>{food.emoji}</div>
              <div style={{ fontSize:13, color:sel?"#c0394f":"#555", fontFamily:"Georgia,serif", fontWeight:sel?600:400 }}>{food.label}</div>
            </div>
          );
        })}
      </div>
      <button onClick={()=>selected.length>0&&onNext(selected)} disabled={selected.length===0} style={{ background:selected.length>0?"linear-gradient(135deg,#e0547a,#c0394f)":"#eee", color:selected.length>0?"white":"#bbb", border:"none", borderRadius:50, padding:"15px 40px", fontSize:16, fontFamily:"'Playfair Display',serif", cursor:selected.length>0?"pointer":"not-allowed", boxShadow:selected.length>0?"0 6px 24px rgba(192,57,79,.3)":"none", transition:"all 0.3s" }}>
        this one! →
      </button>
    </div>
  );
}

/* ── Step 5: Done — auto-emails OWNER_EMAIL on mount ── */
function DoneStep({ date, time, foods }) {
  const [copied, setCopied] = useState(false);
  const [sent,   setSent]   = useState(false);
  const emailSentRef        = useRef(false);

  const timeLabel     = TIMES.find((t)=>t.value===time)?.label.split(" — ")[0] || time;
  const foodLabel     = foods.map((f)=>FOODS.find((x)=>x.id===f)?.label).join(", ");
  const dateFormatted = date
    ? new Date(date+"T12:00:00").toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"})
    : "";

  useEffect(() => {
    if (emailSentRef.current) return;
    emailSentRef.current = true;
    (async () => {
      try {
        if (!window.emailjs) {
          await new Promise((resolve, reject) => {
            const s = document.createElement("script");
            s.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
            s.onload = resolve;
            s.onerror = reject;
            document.head.appendChild(s);
          });
          window.emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
        }
        await window.emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
          to_email: OWNER_EMAIL,
          date:     dateFormatted,
          time:     timeLabel,
          food:     foodLabel,
        });
        setSent(true);
      } catch (err) {
        console.error("EmailJS error:", err);
      }
    })();
  }, []);

  const copy = () => {
    const plan = `📅 ${dateFormatted} at ${timeLabel}\n🍽️ ${foodLabel}\n\ncan't wait!! 💗`;
    navigator.clipboard.writeText(plan).then(()=>{
      setCopied(true);
      setTimeout(()=>setCopied(false),2000);
    });
  };

  return (
    <div style={{ textAlign:"center", padding:"0 24px", position:"relative", zIndex:1, width:"100%", maxWidth:460, margin:"0 auto" }}>
      <HeartProgress step="done" />
      <div style={{ fontSize:56, marginBottom:12, animation:"bounce 0.6s ease" }}>💌</div>
      <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(2rem,8vw,3rem)", color:"#c0394f", margin:"0 0 8px", fontWeight:700 }}>
        It's a date! 💝
      </h1>
      <p style={{ color:"#888", fontSize:15, fontFamily:"Georgia,serif", margin:"0 0 6px" }}>
        {time==="18:00"?"6:00 PM, got it. bringing snacks just in case 🍟":`${timeLabel}, got it. this is gonna be fun 🎉`}
      </p>
      <p style={{ color:"#999", fontSize:13, fontFamily:"Georgia,serif", fontStyle:"italic", margin:"0 0 24px", lineHeight:1.6 }}>
        p.s. normal people text. i made a website during lunch.<br/>for you. no big deal.
      </p>
      <div style={{ background:"white", borderRadius:16, padding:"20px 24px", margin:"0 auto 24px", boxShadow:"0 4px 24px rgba(192,57,79,.08)", textAlign:"left" }}>
        <div style={{ display:"flex", gap:12, marginBottom:16, alignItems:"flex-start" }}>
          <span style={{ fontSize:20 }}>📅</span>
          <div>
            <div style={{ fontSize:11, fontWeight:700, color:"#aaa", letterSpacing:1, textTransform:"uppercase", fontFamily:"Georgia,serif", marginBottom:2 }}>WHEN</div>
            <div style={{ color:"#c0394f", fontFamily:"'Playfair Display',serif", fontSize:15, fontWeight:600 }}>{dateFormatted}</div>
            <div style={{ color:"#888", fontFamily:"Georgia,serif", fontSize:14 }}>at {timeLabel}</div>
          </div>
        </div>
        <div style={{ display:"flex", gap:12, alignItems:"flex-start" }}>
          <span style={{ fontSize:20 }}>🍽️</span>
          <div>
            <div style={{ fontSize:11, fontWeight:700, color:"#aaa", letterSpacing:1, textTransform:"uppercase", fontFamily:"Georgia,serif", marginBottom:2 }}>FOOD</div>
            <div style={{ color:"#333", fontFamily:"Georgia,serif", fontSize:15 }}>{foodLabel}</div>
          </div>
        </div>
      </div>
      {sent && (
        <p style={{ color:"#c0a0a8", fontSize:12, fontFamily:"Georgia,serif", fontStyle:"italic", margin:"0 0 16px" }}>
          ✓ details sent to your inbox
        </p>
      )}
      <button onClick={copy} style={{ background:copied?"#4caf50":"linear-gradient(135deg,#e0547a,#c0394f)", color:"white", border:"none", borderRadius:50, padding:"14px 28px", fontSize:15, fontFamily:"'Playfair Display',serif", cursor:"pointer", boxShadow:"0 6px 24px rgba(192,57,79,.3)", transition:"all 0.3s", display:"flex", alignItems:"center", gap:8, margin:"0 auto" }}>
        {copied?"✓ Copied!":"📋 Copy plan & text me"}
      </button>
    </div>
  );
}

/* ── Root ── */
export default function DatePlanner() {
  const [step,       setStep]       = useState("ask");
  const [dateChoice, setDateChoice] = useState({ date:"", time:"" });
  const [foodChoice, setFoodChoice] = useState([]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap');
        * { box-sizing:border-box; margin:0; padding:0; }
        body { background:#fdf5f7; }
        @keyframes floatHeart { 0%,100%{transform:translateY(0) rotate(-10deg)} 50%{transform:translateY(-18px) rotate(10deg)} }
        @keyframes wiggle     { 0%,100%{transform:rotate(0)} 25%{transform:rotate(-12deg) scale(1.1)} 75%{transform:rotate(12deg) scale(1.1)} }
        @keyframes bounce     { 0%{transform:scale(.5);opacity:0} 60%{transform:scale(1.15)} 100%{transform:scale(1);opacity:1} }
      `}</style>

      <div style={{ minHeight:"100vh", background:"linear-gradient(160deg,#fdf5f7 0%,#fce8ed 50%,#fdf5f7 100%)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"32px 16px", position:"relative", overflow:"hidden" }}>
        <FloatingHearts />
        {step==="ask"  && <AskStep  onYes={()=>setStep("yes")} />}
        {step==="yes"  && <YesStep  onNext={()=>setStep("when")} />}
        {step==="when" && <WhenStep onNext={(c)=>{ setDateChoice(c); setStep("food"); }} />}
        {step==="food" && <FoodStep onNext={(f)=>{ setFoodChoice(f); setStep("done"); }} />}
        {step==="done" && <DoneStep date={dateChoice.date} time={dateChoice.time} foods={foodChoice} />}
      </div>
    </>
  );
}
