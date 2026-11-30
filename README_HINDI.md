# मेरी खेती और मछली - GitHub से Android ऐप बनाने की गाइड

## इस फोल्डर में क्या है
- `index.html` - पूरा ऐप (नया डिज़ाइन, आपका Firebase/AI/लॉगिन कोड वैसा ही)
- `manifest.json` - ऐप का नाम, रंग, आइकन
- `sw.js` - ऑफ़लाइन चलाने के लिए
- `icons/` - ऐप के आइकन
- `.nojekyll` - GitHub Pages के लिए

## भाग 1: GitHub पर डालें (मुफ़्त वेबसाइट बनेगी)
1. github.com पर लॉगिन करें → **New repository** → नाम: `my-farm` → **Public** → Create।
2. **uploading an existing file** पर दबाएँ।
3. इस ज़िप के **अंदर की सारी फ़ाइलें और icons फोल्डर** खींचकर डालें (ज़िप खुद नहीं)। `.nojekyll` न दिखे तो छोड़ दें, ज़रूरी नहीं।
4. **Commit changes** दबाएँ।
5. **Settings → Pages → Branch: main → / (root) → Save**।
6. 1-2 मिनट बाद लिंक मिलेगा: `https://आपका-नाम.github.io/my-farm/`

## भाग 2: Android ऐप (APK) बनाएँ
**तरीका A (सबसे आसान): PWABuilder**
1. pwabuilder.com खोलें → ऊपर अपना GitHub Pages लिंक डालें → Start।
2. **Package for stores → Android** → Generate।
3. ज़िप डाउनलोड होगी। उसमें `.apk` फ़ाइल होती है। फ़ोन में डालकर इंस्टॉल करें ("अज्ञात स्रोत से इंस्टॉल" की अनुमति देनी होगी)।

**तरीका B (बिना APK, तुरंत): Chrome → ⋮ → Add to Home screen**। यह भी ऐप की तरह खुलता है।

## ज़रूरी सुरक्षा
- Firebase Database के **Rules** जाँच लें, ताकि कोई भी आपका डेटा न पढ़ सके। बिना सही Rules के "फ़ार्म कोड" ही एकमात्र ताला रहता है, इसलिए कोड लंबा और अनोखा रखें।
- Gemini API Key सिर्फ़ अपने फ़ोन में सेव होती है। किसी को देना नहीं।
- Gemini API Key की सीमा/शर्तें Google की होती हैं।

## ऐप अपडेट करना
`index.html` बदलकर GitHub पर फिर अपलोड करें। साथ में `sw.js` में `kheti-v1` को `kheti-v2` कर दें, ताकि सबके फ़ोन में नया वर्ज़न आए।
