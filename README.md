# Million Dollar Secret 💰

A social deduction party game inspired by the Netflix show "O Segredo de Um Milhão de Dólares" (The Million Dollar Secret).

## About

Million Dollar Secret is a multiplayer browser game where players try to discover who among them is the secret millionaire. One player is randomly selected to hold the million dollars and must complete secret missions while avoiding detection. Other players work together to identify and eliminate the millionaire.

## Features

- **Multilingual**: Available in English, Portuguese, and Spanish
- **P2P Multiplayer**: No server required - games are hosted directly by players
- **Mobile-First Design**: Optimized for smartphones and tablets
- **Social Gameplay**: Designed for 4-12 players in the same room
- **Secret Missions**: The millionaire receives unique challenges each round
- **Special Powers**: Shield, Redirect, Cloak, and Insight abilities
- **Mini-games**: Compete in challenges to earn clues
- **Trophy Room**: Win challenges to receive hints about the millionaire
- **Progressive Web App**: Install on your device for offline access

## How to Play

1. **Create or Join a Room**: One player creates a room and shares the code with friends
2. **Role Assignment**: One random player becomes the Millionaire, others become Hunters
3. **Discussion Phase**: Talk, strategize, and try to identify suspicious behavior
4. **Challenge Phase**: Compete in mini-games - winners get clues about the millionaire
5. **Voting Phase**: Vote to eliminate who you think is the millionaire
6. **Scoring**: Earn points for correct votes, completing missions, and surviving rounds

### Scoring System

| Action | Points |
|--------|--------|
| Millionaire surviving a round | +100 |
| Correct vote (voting for millionaire) | +150 |
| Wrong vote | -50 |
| Mission complete (millionaire) | +200 |
| Mission failed (millionaire) | -100 |
| Mini-game win | +75 |
| Finding the millionaire | +300 |
| Millionaire escaping (final) | +500 |

### Powers (Millionaire Only)

- 🛡️ **Shield**: Block one elimination vote
- ↪️ **Redirect**: Move 2 votes against you to another player
- 👻 **Cloak**: Hide your vote in the results
- 👁️ **Insight**: See how one player voted

## Technical Stack

- Pure HTML5, CSS3, and JavaScript
- PeerJS for WebRTC P2P connections
- LocalStorage for state persistence
- Web Audio API for sound effects
- Service Worker for PWA support

## Installation

### For Players
Simply visit the game URL and start playing! You can also install it as an app on your phone.

### For Developers
```bash
# Clone the repository
git clone https://github.com/yourusername/million-dollar-secret.git

# Navigate to the project
cd million-dollar-secret

# Serve with any static file server
npx serve
# or
python -m http.server 8000
```

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 14+
- Edge 80+

## License

MIT License - feel free to use, modify, and distribute.

## Credits

Inspired by "O Segredo de Um Milhão de Dólares" (The Million Dollar Secret) - Netflix 2025

---

Made with ❤️ for game nights with friends
