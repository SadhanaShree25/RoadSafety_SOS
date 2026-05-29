import express from 'express';
import { getNearbyServices } from '../utils/mockServices.js';

const router = express.Router();

const KNOWLEDGE = [
  {
    keywords: ['unconscious', 'not breathing', 'cpr', 'breathing'],
    en: 'Check responsiveness. Call 108 immediately. If not breathing, start CPR: 30 chest compressions, 2 rescue breaths. Do not move neck if spinal injury suspected.',
    ta: 'பலியாள் சுயநினைவு இல்லையா என சரிபார்க்கவும். உடனே 108 அழைக்கவும். சுவாசம் இல்லை என்றால் CPR தொடங்கவும். முதுகெலும்பு காயம் சந்தேகம் இருந்தால் நகர்த்த வேண்டாம்.',
  },
  {
    keywords: ['bleeding', 'blood', 'cut', 'wound'],
    en: 'Apply firm pressure with clean cloth for 10+ minutes. Elevate injured limb if possible. Do not remove embedded objects. Call ambulance for heavy bleeding.',
    ta: 'சுத்தமான துணியால் 10 நிமிடங்கள் அழுத்தம் கொடுக்கவும். காயம் உள்ள உறுப்பை உயர்த்தவும். உட்பொதிந்த பொருட்களை அகற்ற வேண்டாம்.',
  },
  {
    keywords: ['burn', 'fire'],
    en: 'Cool burn with running water 20 minutes. Remove tight jewelry. Cover with sterile non-stick dressing. Do not apply ice or butter.',
    ta: 'காயத்தை ஓடும் தண்ணீரால் 20 நிமிடம் குளிர்விக்கவும். கச்சிதமான நகைகளை அகற்றவும். பனிக்கட்டி பயன்படுத்த வேண்டாம்.',
  },
  {
    keywords: ['helmet', 'head', 'injury'],
    en: 'Do not remove helmet if rider is conscious and breathing. Stabilize head in neutral position. Wait for trained responders.',
    ta: 'பைக் ஓட்டுநர் உயிருடன் இருந்தால் ஹெல்மெட்டை அகற்ற வேண்டாம். தலையை நிலையாக வைத்திருக்கவும்.',
  },
  {
    keywords: ['nearby', 'hospital', 'ambulance', 'help', 'emergency'],
    en: 'Use the Emergency Map to find trauma centres, 108 ambulances, and police within 15km. Tap SOS for instant location share.',
    ta: 'அவசர வரைபடத்தில் 15 கிமீ உள்ள மருத்துவமனை, 108 ஆம்புலன்ஸ், போலீஸ் காணலாம். SOS அழுத்தி இருப்பிடம் பகிரவும்.',
  },
  {
    keywords: ['choking'],
    en: 'Encourage coughing if partial blockage. For full choking: 5 back blows, 5 abdominal thrusts (Heimlich). Call 108 if unsuccessful.',
    ta: 'முழு மூச்சுத்திணறல்: 5 முதுகு அடிப்புகள், 5 வயிற்று அழுத்தங்கள். வெற்றி இல்லை என்றால் 108 அழைக்கவும்.',
  },
];

const DEFAULT_RESPONSE = {
  en: 'I am RoadSoS AI Assistant. Ask about first aid, nearby emergency help, or safety guidelines. Try: "How to help unconscious accident victim?" or "அருகிலுள்ள ஆம்புலன்ஸ்"',
  ta: 'நான் RoadSoS AI உதவியாளர். முதலுதவி, அருகிலுள்ள அவசர உதவி, பாதுகாப்பு வழிகாட்டுதல்கள் கேளுங்கள்.',
};

router.post('/chat', (req, res) => {
  const { message, language = 'en', lat, lng } = req.body;
  const text = (message || '').toLowerCase();
  const lang = language === 'ta' ? 'ta' : 'en';

  for (const item of KNOWLEDGE) {
    if (item.keywords.some((k) => text.includes(k))) {
      let reply = item[lang];
      if (item.keywords.some((k) => ['nearby', 'hospital', 'ambulance'].includes(k)) && lat && lng) {
        const nearby = getNearbyServices(lat, lng, 10).slice(0, 3);
        reply += '\n\nNearest: ' + nearby.map((s) => `${s.name} (${s.distance}km, ${s.phone})`).join('; ');
      }
      return res.json({ reply, language: lang, source: 'rules' });
    }
  }

  res.json({ reply: DEFAULT_RESPONSE[lang], language: lang, source: 'default' });
});

export default router;
