# Day 10: 🎭 Improv Battle - Voice Improv Game Show

> **The Grand Finale!** Welcome to **Day 10** of the AI Voice Agents Challenge! 

Today we're building **Improv Battle**, an interactive voice-powered improv game show where you face off against a charismatic AI host in hilarious improv scenarios. This is the perfect finale - combining everything we've learned about voice agents, conversation flow, state management, and creating engaging AI personalities!

## 🎯 Challenge Overview

**Build a voice-first improv game show where:**
- 🎙️ An AI host with TV game show energy welcomes you by name
- 🎬 You get 3 wild improv scenarios to perform
- 🎤 Perform them entirely through voice
- 💬 Get specific, entertaining feedback after each round
- 🏆 Receive a closing summary celebrating your performance

**Why This Is Special:**
This finale project showcases the full power of voice AI - natural conversation, dynamic personality, real-time interaction, and entertainment value. It's not just functional, it's FUN!

## ✨ Features

### 🎭 Game Show Experience
- **Charismatic AI Host**: TV game show personality with Murf Terrell voice (Promo style)
- **Energetic Welcome**: "Ladies and gentlemen, welcome to IMPROV BATTLE!"
- **3 Wild Scenarios**: 
  - Waiter with escaped food
  - Superhero with damp powers
  - Tech support for confused grandma
- **Voice-First Gameplay**: Perform improv scenes entirely through voice
- **Specific Feedback**: Host mentions actual things you said ("I loved when you said...")
- **Varied Reactions**: Supportive, neutral, and playfully critical feedback
- **Natural Flow**: Say "end scene" to move on, "stop game" to exit
- **Personalized**: Uses your name throughout the entire game

### 🎨 Professional UI
- **Animated Network Background**: Subtle connecting lines and nodes (60s loop)
- **Sequential Entrance Animations**: Title → Card → List → Input → Button
- **Emerald Accent Theme**: Single vibrant color with strategic highlights
- **Floating Card Design**: Deep shadows with glow effects on hover
- **Name Input Field**: Emerald focus ring with smooth transitions
- **Solid CTA Button**: Dark background with emerald border, fills on hover
- **Comedy/Tragedy Masks**: Animated floating icons with hover effects

## 📁 Project Structure

```
Day10/
├── backend/
│   ├── src/
│   │   └── agent.py          # Improv Battle game logic & state machine
│   └── .env                  # Environment configuration
├── frontend/
│   ├── components/
│   │   └── app/
│   │       └── welcome-view.tsx    # Theatrical landing page
│   ├── app-config.ts         # Improv Battle branding
│   └── .env.local            # Frontend configuration
└── README.md                 # This file
```

## 🛠️ Technology Stack

### Backend
- **LiveKit Agents** - Real-time voice agent framework
- **Murf Falcon TTS** - Ultra-fast text-to-speech (Terrell voice, Promo style for high energy)
- **Google Gemini 2.5 Flash** - LLM for dynamic host personality and specific feedback
- **AssemblyAI** - High-accuracy speech-to-text transcription
- **Python 3.12** - Backend runtime with async/await

### Frontend
- **Next.js 15** - React framework with Turbopack
- **LiveKit Components React** - Real-time voice UI components
- **Tailwind CSS** - Utility-first styling with custom animations
- **TypeScript** - Type-safe development
- **Custom CSS Animations** - Sequential entrance, hover effects, animated network background

### Key Technical Features
- **Self-hosted LiveKit** - Complete control, no cloud dependencies
- **Noise Cancellation (BVC)** - Crystal-clear audio quality
- **Multilingual Turn Detection** - Natural conversation flow
- **Preemptive Generation** - Faster responses with parallel processing
- **Session Management** - Proper state tracking across conversation
- **Dynamic Voice Synthesis** - Real-time TTS with natural pacing

## 🎮 How the Game Works

### Game Flow

1. **Welcome Screen**
   - Player enters their name
   - Clicks "START IMPROV BATTLE"
   - Name is stored and passed to agent

2. **Energetic Welcome**
   - Host: "Ladies and gentlemen, welcome to IMPROV BATTLE!"
   - Host: "I'm your host, and joining us today is [Your Name]!"
   - Host: "Give it up for [Your Name], everybody!"
   - Explains rules and gets player ready

3. **Round 1: Waiter Scene**
   - Host gives scenario about escaped food
   - Player performs improv
   - Player says "end scene"
   - Host gives specific feedback

4. **Round 2: Superhero Scene**
   - Host gives scenario about damp powers
   - Player performs improv
   - Player says "end scene"
   - Host gives feedback with playful critique

5. **Round 3: Tech Support Scene**
   - Host gives scenario about grandma and computer
   - Player performs improv
   - Player says "end scene"
   - Host gives enthusiastic feedback

6. **Grand Finale**
   - Host: "And that's a wrap, [Your Name]!"
   - Celebrates creativity and commitment
   - Thanks player for playing

### Agent Instructions

The agent is programmed with specific instructions:

```python
# Personality: Energetic, fun, theatrical TV game show host
# Keep responses SHORT and PUNCHY (1-2 sentences)
# Be SPECIFIC - mention actual things the player said
# Vary reactions: supportive → mixed → enthusiastic
# Count rounds clearly and end after Round 3
class ImprovState:
    player_name: str = ""
    current_round: int = 0
    max_rounds: int = 3
    rounds: List[ImprovRound] = field(default_factory=list)
    phase: str = "intro"  # intro | awaiting_improv | reacting | done
```

### Sample Scenarios

- "You're a waiter who has to tell a customer that their order literally escaped from the kitchen..."
- "You're a tech support agent trying to explain to your grandmother how to turn on a computer, but she thinks you're talking about a toaster..."
- "You're a superhero whose only power is making things slightly damp, and you have to save the city..."
- And 7 more hilarious scenarios!

## 🚀 Quick Start

### Prerequisites

- **Python 3.12+** with [uv](https://docs.astral.sh/uv/) package manager
- **Node.js 18+** with pnpm
- **LiveKit Server** (install via `brew install livekit` on macOS)
- **API Keys**:
  - Murf API Key (for Falcon TTS)
  - Google API Key (for Gemini LLM)
  - Deepgram API Key (for STT)
  - LiveKit credentials (Cloud or self-hosted)

### 1. Navigate to Day 10

```bash
cd Day10
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
uv sync

# Copy environment file and configure
cp .env.example .env

# Edit .env with your credentials:
# LIVEKIT_URL=ws://127.0.0.1:7880
# LIVEKIT_API_KEY=devkey
# LIVEKIT_API_SECRET=secret
# MURF_API_KEY=your_murf_api_key
# GOOGLE_API_KEY=your_google_api_key
# DEEPGRAM_API_KEY=your_deepgram_api_key

# Download required models
uv run python src/agent.py download-files
```

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
pnpm install

# Copy environment file and configure
cp .env.example .env.local

# Edit .env.local with LiveKit credentials:
# LIVEKIT_API_KEY=devkey
# LIVEKIT_API_SECRET=secret
# LIVEKIT_URL=ws://127.0.0.1:7880
```

### 4. Run the Application

#### Option A: Use the convenience script

```bash
chmod +x start_app.sh
./start_app.sh
```

This starts all three services automatically.

#### Option B: Run services individually

```bash
# Terminal 1 - LiveKit Server
livekit-server --dev

# Terminal 2 - Backend Agent
cd backend
uv run python src/agent.py dev

# Terminal 3 - Frontend
cd frontend
pnpm dev
```

### 5. Start Playing!

1. Open http://localhost:3000
2. Click "🎬 START IMPROV BATTLE"
3. Allow microphone permissions
4. Say your name when asked
5. Listen to the scenario
6. Perform your improv!
7. Say "end scene" when done
8. Get feedback and move to next round!

## 💬 Example Gameplay

### Round 1
```
Host: "Welcome to IMPROV BATTLE! What's your name?"
You: "I'm Alex!"
Host: "Awesome, Alex! Here's round 1: You're a waiter who has to tell 
       a customer that their order literally escaped from the kitchen 
       and is now running loose in the restaurant. Start whenever 
       you're ready, and say 'end scene' when you're done!"
You: [Performs improv scene]
You: "End scene"
Host: "Ha! I loved how you described the chicken running past the salad bar! 
       The panic in your voice was perfect. Nice commitment to the bit!"
```

### Round 2
```
Host: "Alright! Round 2! You're a superhero whose only power is making 
       things slightly damp, and you have to save the city. Go ahead!"
You: [Performs scene]
Host: "Okay, the 'Dampness Man' catchphrase was hilarious! Though I 
       wanted to hear more about HOW you'd actually save the city. 
       But solid energy!"
```

### Finale
```
Host: "And that's a wrap, Alex! You tackled 3 wild scenarios and 
       brought the energy! You were creative, committed, and 
       entertaining. Thanks for playing IMPROV BATTLE! You're a star!"
```

## 🎯 Challenge Objectives Completed

✅ **Voice-First Game Show**: Complete improv game through voice only  
✅ **State Machine**: Proper game flow with intro → rounds → finale  
✅ **Dynamic Host Personality**: Energetic, specific, varied feedback  
✅ **Scenario System**: 10 unique improv scenarios  
✅ **Turn Detection**: Recognizes "end scene" and natural pauses  
✅ **Early Exit**: Can stop game anytime  
✅ **Theatrical UI**: Game show aesthetic with animations  
✅ **Session Management**: Proper state tracking across conversation  

## 🎨 Key Implementation Details

### Agent Personality

The host is designed to be:
- **Energetic**: High-energy game show host vibe
- **Specific**: Mentions actual things the player said/did
- **Varied**: Mixes praise, neutral, and playful criticism
- **Constructive**: Always safe and encouraging
- **Theatrical**: Speaks like they're on live TV

### State Management

Uses `ImprovState` dataclass to track:
- Player name
- Current round number
- Game phase (intro/awaiting_improv/reacting/done)
- All round data (scenarios, performances, reactions)

### Event Handling

Uses LiveKit's `user_speech_committed` event to:
- Detect player name in intro
- Recognize "end scene" command
- Handle early exit requests
- Manage phase transitions
- Trigger host reactions

## 🎓 What You Learned

- Building interactive voice games
- State machine implementation for conversation flow
- Dynamic AI personality with varied responses
- Turn detection and command recognition
- Session lifecycle management
- Creating engaging voice-first experiences
- Game show host persona design

## 🚀 Enhancement Ideas

Take Improv Battle further:
- Add scoring system based on performance
- Implement difficulty levels (easy/medium/hard scenarios)
- Add multiplayer mode (players take turns)
- Record and playback performances
- Add themed scenario packs (horror, romance, sci-fi)
- Implement audience reactions/sound effects
- Add leaderboard for top performers
- Create custom scenario builder

## 🐛 Troubleshooting

### Host not responding
- Check all three services are running
- Verify API keys in `.env` files
- Check browser console for errors
- Ensure microphone permissions granted

### Scenarios repeating
- The system randomly selects from 10 scenarios
- With 3 rounds, some repetition is possible
- Add more scenarios to `IMPROV_SCENARIOS` list

### Host not detecting "end scene"
- Speak clearly and pause after saying it
- Alternative: just stop talking and the host will react
- Check STT accuracy in logs

## 📚 Documentation & Resources

- [Murf Falcon TTS](https://murf.ai/api/docs/text-to-speech/streaming)
- [LiveKit Agents](https://docs.livekit.io/agents)
- [Google Gemini](https://ai.google.dev/gemini-api/docs)
- [Deepgram](https://developers.deepgram.com/)
- [Next.js 15](https://nextjs.org/docs)

## 🎉 Challenge Complete!

Congratulations on completing Day 10 and the entire **10 Days of AI Voice Agents Challenge**! 

You've built:
1. Basic voice agent
2. AI Barista
3. Wellness companion
4. Active recall tutor
5. Sales SDR
6. Fraud detection agent
7. Grocery ordering assistant
8. Escape room game
9. E-commerce shopping assistant
10. **Improv Battle game show!**

You've mastered voice AI development with LiveKit, Murf Falcon, and modern AI tools. Share your journey on LinkedIn and tag @murf.ai!

## 📄 License

MIT License - See LICENSE file for details

## 🙏 Acknowledgments

Built for the **AI Voice Agents Challenge** by [murf.ai](https://murf.ai)

Powered by:
- LiveKit Agents
- Murf Falcon TTS
- Google Gemini
- Deepgram

---

**🎭 Day 10 Complete! The Grand Finale! 🎭**

You've built an interactive voice improv game show! Share your performance on LinkedIn!

#MurfAIVoiceAgentsChallenge #10DaysofAIVoiceAgents
