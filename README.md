# 🎭 Interactive Login System with Animated Characters

A modern, user-friendly authentication system featuring three adorable animated characters that react to user interactions. Built with React, Vite, and Tailwind CSS.

<img width="1366" height="768" alt="Screenshot (43)" src="https://github.com/user-attachments/assets/6cf9eda4-c59e-4cbb-a25b-6c5479dffe7d" />


## ✨ Features

### 🎨 Beautiful UI/UX
- **Modern Design**: Gradient backgrounds, rounded corners, and smooth animations
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile devices
- **Dark/Light Mode Ready**: Clean, professional design with customizable themes

### 👀 Interactive Animated Characters
Three unique characters (Triangle, Circle, Rectangle) that:
- **Track Mouse Movement**: Eyes follow your cursor around the screen
- **React to Password Visibility**: Close eyes or look away when password is shown
- **Show Emotions**: Become sad when validation fails, return to happy automatically
- **Animated Tears**: Display falling tears when sad
- **Smooth Transitions**: All animations are buttery smooth with CSS transitions

### 🔐 Complete Authentication System
- **Login Form**: Secure login with phone number and password validation
- **Signup Form**: Create new accounts with full validation
- **Forget Password**: Reset password functionality with phone number verification
- **Password Strength Meter**: Real-time password strength indicator with visual feedback

### ✅ Advanced Form Validation
- **Phone Number**: Validates 11-digit phone numbers
- **Password Strength**: Requires 5+ characters, uppercase letter, and special character
- **Real-time Feedback**: Immediate validation messages and visual cues
- **Character Reactions**: Characters become sad for 5 seconds on validation errors

### 🎉 User Feedback System
- **Success Notifications**: Beautiful slide-down notifications for successful actions
- **Auto-dismiss**: Notifications automatically close after 4 seconds
- **Manual Close**: Users can dismiss notifications anytime
- **Gradient Design**: Eye-catching green gradient with success icon

### ⚙️ Configurable Behavior
- **Password Visibility**: Choose between "close eyes" or "look left" when password is visible
- **Easy Configuration**: Simple variable to switch between behaviors

## 🚀 Technologies Used

- **React 18**: Modern React with hooks
- **Vite**: Lightning-fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **SVG Animations**: Smooth, scalable character animations
- **CSS Animations**: Custom keyframe animations for floating and breathing effects

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd my-project
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   ```
   Navigate to http://localhost:5173
   ```

## 🎮 Usage

### Login
1. Enter your 11-digit phone number
2. Enter your password (must be strong)
3. Click "Sign In"
4. Characters will react to validation errors or celebrate success!

### Signup
1. Click "Create Account" from the login page
2. Fill in your full name, phone number, and password
3. Confirm your password
4. Watch the password strength meter
5. Submit to create your account

### Forgot Password
1. Click "Forgot Password?" from the login page
2. Enter your phone number
3. Receive a reset link notification
4. Automatically redirected to login

## 🎨 Character Behaviors

### Mouse Tracking
Characters follow your cursor when you move your mouse over the page.

### Password Visibility
Configure in `src/components/LoginPage.jsx` (line 63):
```javascript
const behaveToPasswordVisiblity = "close"; // Options: "close" or "left"
```

- **"close"**: Characters close their eyes when password is visible
- **"left"**: Characters look to the left when password is visible

### Emotion States
- **Happy**: Default state with smile
- **Sad**: Displayed for 5 seconds after validation errors
- **Blinking**: Characters blink when typing

## 📁 Project Structure

```
my-project/
├── public/
│   └── svg/
│       ├── eye-close-svgrepo-com.svg
│       └── eye-open-svgrepo-com.svg
├── src/
│   ├── components/
│   │   ├── characters/
│   │   │   ├── CircleCharacter.jsx      # Red circle character
│   │   │   ├── RectangleCharacter.jsx   # Blue rectangle character
│   │   │   └── TriangleCharacter.jsx    # Orange triangle character
│   │   ├── Ui/
│   │   │   ├── Button.jsx               # Reusable button component
│   │   │   ├── Dropdown.jsx             # Dropdown component
│   │   │   ├── Input.jsx                # Input field with eye toggle
│   │   │   ├── Progressbar.jsx          # Password strength indicator
│   │   │   └── SuccessNotification.jsx  # Success notification toast
│   │   ├── CharacterDisplay.jsx         # Character container & orchestrator
│   │   ├── ForgetPassword.jsx           # Forgot password form
│   │   ├── LoginForm.jsx                # Login form component
│   │   ├── LoginPage.jsx                # Main page container
│   │   └── Signup.jsx                   # Signup form component
│   ├── hooks/
│   │   └── useMouseTracking.js          # Custom hook for mouse tracking
│   ├── utils/
│   │   └── password.js                  # Password validation utilities
│   ├── App.css                          # Global styles
│   ├── App.jsx                          # Main app component
│   ├── index.css                        # Tailwind imports & animations
│   └── main.jsx                         # App entry point
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── README.md
```

## 🎯 Key Features Breakdown

### Character Components
Each character has:
- Unique shape and gradient colors
- Independent eye tracking logic
- Sad/happy expressions
- Animated tears when sad
- Sparkle effects
- Blush cheeks (when happy)
- Smooth floating animation

### Form Validation
- **Phone Number**: Must be exactly 11 digits
- **Password Strength**:
  - Minimum 5 characters
  - At least 1 uppercase letter
  - At least 1 special character
- **Password Match**: Confirmation must match (signup)
- **Full Name**: Required for signup

### Animations
- **Floating**: Characters gently float up and down
- **Breathing**: Subtle scale animation
- **Tears**: Animated falling tears when sad
- **Eye Tracking**: Smooth pupil movement
- **Transitions**: All state changes are smoothly animated

## 🛠️ Customization

### Change Character Colors
Edit gradient definitions in character components:
```javascript
// In TriangleCharacter.jsx
<linearGradient id="triangleGradient">
  <stop offset="0%" stopColor="#fbbf24" />  // Change these colors
  <stop offset="50%" stopColor="#f59e0b" />
  <stop offset="100%" stopColor="#f97316" />
</linearGradient>
```

### Adjust Password Requirements
Edit `src/utils/password.js`:
```javascript
if (password.length < 5) {  // Change minimum length
  errors.push("Password must be at least 5 characters");
}
```

### Modify Sad Duration
Edit `src/components/LoginPage.jsx`:
```javascript
setTimeout(() => {
  setIsSad(false);
}, 5000);  // Change duration in milliseconds
```

## 🐛 Known Issues

- Linter warnings about Tailwind CSS class names (cosmetic only, doesn't affect functionality)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

Created with ❤️ by [Your Name]

## 🙏 Acknowledgments

- Character design inspired by geometric shapes and minimalist art
- Icons from SVG Repo
- Built with modern React best practices
- Tailwind CSS for rapid UI development

## 📸 Screenshots

### Login Page
*[Add screenshot here]*

### Signup Page
*[Add screenshot here]*

### Forget Password
*[Add screenshot here]*

### Character Reactions
*[Add animated GIF here showing character interactions]*

---

**⭐ If you like this project, please give it a star!**

## 🔮 Future Enhancements

- [ ] Add more character emotions (surprised, confused)
- [ ] Implement actual backend authentication
- [ ] Add social login (Google, GitHub)
- [ ] Add more character customization options
- [ ] Implement dark mode toggle
- [ ] Add sound effects for character reactions
- [ ] Multi-language support
- [ ] Add unit tests and E2E tests
- [ ] PWA support
- [ ] Add more form fields (email, address, etc.)

## 💡 Tips

- Characters are more fun when you move your mouse around!
- Try triggering validation errors to see sad characters
- Watch the password strength meter as you type
- Click the eye icon to see character reactions

---

Made with React ⚛️ | Animated with CSS 🎨 | Powered by Vite ⚡


