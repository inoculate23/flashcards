# 🎓 Learn English Flashcards with Visual Examples

An interactive flashcard game for Thai speakers learning English, featuring visual examples from Pexels API.

## 🌟 Features

- **Bilingual Interface** - Thai and English throughout
- **7 Categories** - Greetings, Daily Life, Food, Numbers, Colors, Family, Travel
- **70+ Vocabulary Words** with Thai translations and pronunciation guides
- **Visual Learning** - Images from Pexels API for each word
- **Interactive Flashcards** - Click to flip and see both sides
- **Score Tracking** - Points system with progress tracking
- **Responsive Design** - Works on desktop and mobile
- **Secure API Key Storage** - Using config.js (gitignored)

## 🚀 Setup Instructions

### 1. Get Your Free Pexels API Key

1. Go to [Pexels API](https://www.pexels.com/api/)
2. Click "Get Started" or "Sign Up"
3. Create a free account
4. Once logged in, you'll receive your API key

### 2. Configure Your API Key (Secure Method)

**Using config.js (Recommended)**
1. Open `config.js`
2. Replace `'YOUR_API_KEY_HERE'` with your actual Pexels API key
3. Example: `PEXELS_API_KEY: 'abc123xyz456'`
4. The file is already in `.gitignore` so it won't be committed to Git

### 3. Run the Game

Simply open `index.html` in any modern web browser!

## 🔒 Security Features

- **config.js** - Stores your API key separately from the main code
- **.gitignore** - Prevents config.js from being committed to version control
- **config.example.js** - Template file that can be safely shared

## 📖 How to Play

1. **Select Category** - Choose from the dropdown menu
2. **Start Game** - Click "เริ่มเกม (Start Game)"
3. **Study** - Look at the image and English word
4. **Flip Card** - Click "พลิกบัตร (Flip Card)" to see Thai translation
5. **Answer** - Press "จำได้ (I Know)" or "ยังไม่จำได้ (Don't Know)"
6. **Track Progress** - Watch your score and progress increase!

## 🎮 Scoring System

- ✅ Correct Answer: **+10 points**
- ❌ Wrong Answer: **-5 points** (minimum 0)

## 🖼️ About Visual Learning

Each flashcard displays a relevant image from Pexels to help with visual memorization. The images are fetched in real-time based on the English word, making learning more engaging and memorable.

**Note:** Images require an internet connection and a valid Pexels API key.

## 🔧 Troubleshooting

### Images Not Loading?

1. Check your API key is correctly added to `config.js`
2. Make sure `config.js` is loaded before `script.js` in the HTML
3. Open browser console (F12) to check for error messages
4. Ensure you have an active internet connection
5. Verify your Pexels API key is valid

### Game Without Images

If you don't want to use the Pexels API, the game will still work perfectly - just without visual examples!

## 📂 File Structure

```
learn_english/
├── index.html          # Main HTML file
├── style.css           # Styles and animations
├── script.js           # Game logic
├── config.js           # API key configuration (gitignored)
├── config.example.js   # Template for config.js
├── .env.example        # Template for .env
├── .gitignore          # Git ignore rules
└── README.md           # This file
```

## 🚀 Sharing Your Project

When sharing this project (e.g., on GitHub):
1. The `.gitignore` file automatically excludes `config.js`
2. Share `config.example.js` instead
3. Others can copy it to `config.js` and add their own API key

## 📱 Browser Compatibility

Works best on:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## 🎨 Technologies Used

- HTML5
- CSS3 (with animations)
- Vanilla JavaScript
- Pexels API for images

## 📝 License

Free to use for educational purposes.

## 🙏 Credits

- Images provided by [Pexels](https://www.pexels.com/)
- Designed for Thai English learners

---

**Enjoy learning English! สนุกกับการเรียนภาษาอังกฤษ! 🎉**
