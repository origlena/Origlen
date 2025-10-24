# 🌟 OriGlena - Your Personal AI Assistant

A professional, feature-rich AI chat application built with React and Google Gemini AI.

**Author:** JARJISH ALAM  
**Version:** 2.0.0  
**License:** MIT

---

## ✨ Features

### Core Functionality
- ✅ **Intelligent AI Chat** - Powered by Google Gemini 2.5 Flash
- ✅ **Real-time Streaming** - See responses as they're generated
- ✅ **Conversation Management** - Rename, delete, and organize chats
- ✅ **Search** - Find conversations instantly
- ✅ **Export** - Download chats in TXT, JSON, or Markdown
- ✅ **Persistent Storage** - Conversations saved locally
- ✅ **Secure Authentication** - Supabase-powered auth

### User Experience
- ✅ **Responsive Design** - Works on all devices
- ✅ **Message Actions** - Copy, retry, delete messages
- ✅ **Professional UI** - Clean blue theme
- ✅ **Loading States** - Skeleton screens and animations
- ✅ **Error Handling** - Graceful error recovery
- ✅ **Accessibility** - WCAG 2.1 compliant

### Technical Features
- ✅ **Performance Optimized** - React.memo, useMemo
- ✅ **Error Boundaries** - Crash protection
- ✅ **LocalStorage** - Offline persistence
- ✅ **No Emojis** - Professional text-only interface

---

## 🛠️ Tech Stack

- **Frontend:** React 18
- **AI Engine:** Google Gemini 2.5 Flash
- **Authentication:** Supabase
- **Storage:** Browser LocalStorage
- **Styling:** Custom CSS
- **Deployment:** Netlify/Vercel ready

---

## 🚀 Quick Start

### InstallationClone repositorygit clone 
cd origlenInstall dependenciesnpm installSetup environmentcp .env.example .envEdit .env with your API keysStart developmentnpm start
### Environment Setup
Create `.env` file:REACT_APP_GEMINI_API_KEY=your_gemini_api_key
REACT_APP_SUPABASE_URL=your_supabase_url
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
---

## 📚 Documentation

- [Deployment Guide](DEPLOY.md)
- [Testing Checklist](TESTING.md)
- [Contributing](CONTRIBUTING.md)

---

## 🎯 Project Structure
origlen/
├── public/             # Static files
├── src/
│   ├── components/     # React components
│   │   ├── LandingPage.js
│   │   ├── Login.js
│   │   ├── ChatPage.js
│   │   ├── Sidebar.js
│   │   ├── MessageRenderer.js
│   │   ├── MessageActions.js
│   │   ├── ExportModal.js
│   │   ├── SettingsModal.js
│   │   ├── ErrorBoundary.js
│   │   └── LoadingSkeleton.js
│   ├── hooks/          # Custom hooks
│   │   └── useStreamingResponse.js
│   ├── App.js          # Main app component
│   ├── index.css       # Global styles
│   └── supabaseClient.js
├── .env.example        # Environment template
├── netlify.toml        # Netlify config
├── vercel.json         # Vercel config
├── package.json        # Dependencies
├── README.md           # This file
├── DEPLOY.md           # Deployment guide
├── TESTING.md          # Testing checklist
└── CONTRIBUTING.md     # Contribution guide
---

## 🎨 Design Philosophy

OriGlena follows these principles:
- **Professional** - No emojis, clean interface
- **Fast** - Optimized performance
- **Accessible** - Works for everyone
- **Reliable** - Comprehensive error handling
- **Beautiful** - Calming blue theme

---

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

---

## 🤝 Contributing

Contributions welcome! See [CONTRIBUTING.md](CONTRIBUTING.md)

---

## 📄 License

MIT License

Copyright (c) 2025 JARJISH ALAM

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction.

---

## 🙏 Acknowledgments

- Google Gemini AI - Powerful language model
- Supabase - Authentication infrastructure
- React team - Excellent framework

---

## 👨‍💻 Author

**JARJISH ALAM**

Built with dedication and attention to detail.

---

## 📞 Support

For issues or questions:
- Open an issue on GitHub
- Check existing documentation
- Review testing checklist

---

**OriGlena - Your Personal AI Assistant**  
*Built by JARJISH ALAM | 2025*
