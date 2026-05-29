# How RoadSoS AI Helps Real People — & How One Person Uses It

## Why it matters (social impact)

Every minute after a road crash without help increases risk of death or permanent injury. In India, many victims cannot call 108 quickly because of injury, shock, or no network. Families often do not know **exact location**. Ambulances lose time searching.

RoadSoS AI closes that gap by:

1. **Detecting** a possible crash automatically  
2. **Sending location + alert** in seconds  
3. **Showing nearest** hospital, 108, police on a map  
4. **Estimating injury severity** so responders prepare  
5. **Guiding bystanders** with first aid (chatbot)  
6. **Working when signal is weak** (offline save + SMS queue)

---

## Who benefits

| Person | Problem today | How RoadSoS helps |
|--------|---------------|-------------------|
| **Bike/car rider** | Unconscious → cannot dial | Auto countdown SOS + voice “Help” |
| **Delivery partner** | Long hours, risky roads | One-tap SOS while riding |
| **Family** | “Where are you?” in emergency | Live track link `/track/xxx` |
| **Bystander** | Panic, no first aid knowledge | AI Assistant steps |
| **Ambulance / hospital** | Wrong address, no triage info | GPS + severity level |
| **Government / NHAI** | No zone-wise data | Analytics heatmap |

---

## How ONE person uses it (step by step)

### Before an emergency (5 minutes, once)

1. Open app → **Register** or use demo account  
2. **Profile** → add blood group, phone, language (English/Tamil)  
3. **Contacts** → add spouse/parent (name, phone, relationship)  
4. Allow **location** and **microphone** when browser asks  
5. (Optional) Add app to home screen (PWA)

### During a crash (automatic path)

1. Phone sensors detect sudden stop/impact (**simulated in demo** via “Simulate Accident”)  
2. Full-screen alert: **“Possible accident detected”**  
3. Countdown: **10 seconds** → user taps **“I’m OK”** OR SOS fires  
4. GPS sent to server → contacts marked notified  
5. Family opens **tracking link** on their phone  

### During emergency (manual path)

1. Tap red **SOS** anywhere in app  
2. Read **alert card**: latitude, longitude, time  
3. Open **Emergency Map** → nearest 108, hospital, police  
4. Tap **call** or **directions**  
5. Upload accident photo → **AI Severity** → “Critical — call ambulance now”  
6. Ask **Assistant**: “How to help unconscious victim?”  

### If no internet

1. Amber banner: **Offline emergency mode**  
2. Last GPS + alert saved on phone  
3. SMS text **prepared** (simulated; real app would send via carrier)  
4. When online again, data syncs to MongoDB  

### After help arrives

1. Mark emergency resolved (API) or close demo  
2. **Analytics** (for planners) shows incident zones over time  

---

## Real-life scenarios (stories for presentation)

**Scenario A — Delivery rider, OMR Chennai**  
Rider skids. App detects impact → SOS in 10s → wife gets link → she guides 108 to exact pin → trauma centre ready.

**Scenario B — Family road trip**  
Father driving. Child in back seat cannot call. Voice SOS: **“உதவி”** → same workflow.

**Scenario C — Highway, weak signal**  
Offline mode stores location → SMS queue → when tower returns, hospital list loads.

---

## What users need

- Smartphone with browser (Chrome recommended)  
- MongoDB-backed server running (your deployment)  
- GPS + mic permissions  
- For Google Maps premium view: API key in `client/.env`  

---

## What users should NOT expect yet (MVP honesty)

- Real 108 dispatch integration  
- Guaranteed SMS without SMS gateway subscription  
- 100% accurate AI from photo (demo model)  
- Every hospital in India in database (mock/regional data today)

---

## One-line pitch

**“RoadSoS AI is like an emergency co-pilot in your pocket — it detects crashes, shares your exact location, finds help nearby, and tells responders how serious it is, even when the network fails.”**
