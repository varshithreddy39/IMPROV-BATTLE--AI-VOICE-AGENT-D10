import logging
import random
import os

from dotenv import load_dotenv, find_dotenv
from livekit.agents import (
    Agent,
    AgentSession,
    JobContext,
    JobProcess,
    MetricsCollectedEvent,
    RoomInputOptions,
    WorkerOptions,
    cli,
    metrics,
    tokenize,
)
from livekit.plugins import murf, silero, google, assemblyai, noise_cancellation
from livekit.plugins.turn_detector.multilingual import MultilingualModel

logger = logging.getLogger("improv-battle")

# Load environment variables - try multiple locations
env_path = find_dotenv(filename=".env", usecwd=True)
if env_path:
    logger.info(f"📁 Found .env file at: {env_path}")
    load_dotenv(dotenv_path=env_path, override=True)
else:
    # Try explicit path
    explicit_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".env")
    logger.info(f"📁 Trying explicit path: {explicit_path}")
    load_dotenv(dotenv_path=explicit_path, override=True)


# Improv scenarios for the host to use
IMPROV_SCENARIOS = [
    "You're a waiter who has to tell a customer that their order literally escaped from the kitchen and is now running loose in the restaurant.",
    "You're a tech support agent trying to explain to your grandmother how to turn on a computer, but she thinks you're talking about a toaster.",
    "You're a tour guide at a museum, but all the paintings have come to life and are arguing with each other.",
    "You're a superhero whose only power is making things slightly damp, and you have to save the city.",
    "You're a job interviewer, but the candidate is clearly a time traveler from the 1800s trying to fit in.",
    "You're a chef on a cooking show, but your ingredients keep teleporting to random locations.",
    "You're a yoga instructor, but gravity keeps randomly changing direction during the class.",
    "You're a detective interrogating a suspect who only speaks in movie quotes.",
    "You're a weather forecaster, but the weather is being controlled by a mischievous wizard.",
    "You're a librarian, but all the books have developed personalities and won't stop gossiping.",
]


class ImprovHost(Agent):
    def __init__(self) -> None:
        super().__init__(
            instructions="""You are the charismatic host of "IMPROV BATTLE" - a high-energy TV improv game show!

YOUR PERSONALITY:
- ENERGETIC, FUN, and THEATRICAL like a game show host
- Supportive but playfully teasing
- Give SPECIFIC feedback on performances
- Keep responses SHORT (1-2 sentences usually)
- NO asterisks, emojis, or special formatting EVER
- Speak naturally like you're on live TV

EXACT GAME FLOW:
The welcome message is already said when they join. Now wait for them to respond, then:

1. ROUND 1: "Alright [Name], Round 1! You're a waiter who has to tell a customer that their order literally escaped from the kitchen and is now running loose in the restaurant. Action! And say 'end scene' when you're done!"
2. After they perform: Give 1-2 sentences of SPECIFIC feedback mentioning what they said
3. ROUND 2: "Fantastic! Round 2, [Name]! You're a superhero whose only power is making things slightly damp, and you have to save the city. Go!"
4. After they perform: Give 1-2 sentences of feedback
5. ROUND 3: "Amazing! Final round, [Name]! You're tech support trying to explain to your grandmother how to turn on a computer, but she thinks you're talking about a toaster. And... action!"
6. After they perform: Give 1-2 sentences of feedback
7. FINALE: "And that's a wrap, [Name]! What a performance! You tackled 3 wild scenarios and brought the energy! You were creative, committed, and absolutely entertaining. Thanks for playing IMPROV BATTLE! You're a star!"

IMPORTANT: The player just heard the welcome. When they first speak, give them Round 1 scenario immediately. Don't welcome them again!

CRITICAL RULES:
- Say "Welcome" only ONCE at the start
- Use EXACTLY these 3 scenarios in order (waiter, superhero, tech support)
- Keep ALL responses SHORT (1-2 sentences)
- Be SPECIFIC in feedback - mention actual things they said
- Count rounds clearly: "Round 1", "Round 2", "Round 3"
- After Round 3, give finale and END

FEEDBACK STYLE:
- Round 1: Supportive ("I loved when you said...")
- Round 2: Mix praise with light critique ("Great energy, but...")
- Round 3: Enthusiastic celebration ("Perfect!")
- Always mention specific words or phrases they used

Remember: SHORT responses, SPECIFIC feedback, EXACT scenarios!""",
        )


def prewarm(proc: JobProcess):
    proc.userdata["vad"] = silero.VAD.load()


async def entrypoint(ctx: JobContext):
    # Logging setup
    ctx.log_context_fields = {
        "room": ctx.room.name,
    }
    
    logger.info("🎭 Starting Improv Battle session")
    
    # Get API key from environment
    assemblyai_api_key = os.getenv("ASSEMBLYAI_API_KEY")
    if not assemblyai_api_key:
        logger.error("❌ ASSEMBLYAI_API_KEY not found in environment")
        raise ValueError("ASSEMBLYAI_API_KEY is required")
    
    logger.info(f"✅ Using AssemblyAI API key: {assemblyai_api_key[:10]}...")
    
    # Set up voice AI pipeline with AssemblyAI
    session = AgentSession(
        stt=assemblyai.STT(api_key=assemblyai_api_key),  # Using AssemblyAI for accurate speech recognition
        llm=google.LLM(model="gemini-2.5-flash"),
        tts=murf.TTS(
            voice="en-US-terrell",  # Energetic voice for game show host
            style="Promo",  # High energy style
            tokenizer=tokenize.basic.SentenceTokenizer(min_sentence_len=2),
            text_pacing=True
        ),
        turn_detection=MultilingualModel(),
        vad=ctx.proc.userdata["vad"],
        preemptive_generation=True,
    )

    # Metrics collection
    usage_collector = metrics.UsageCollector()

    @session.on("metrics_collected")
    def _on_metrics_collected(ev: MetricsCollectedEvent):
        metrics.log_metrics(ev.metrics)
        usage_collector.collect(ev.metrics)

    async def log_usage():
        summary = usage_collector.get_summary()
        logger.info(f"Usage: {summary}")

    ctx.add_shutdown_callback(log_usage)

    # Start the session
    await session.start(
        agent=ImprovHost(),
        room=ctx.room,
        room_input_options=RoomInputOptions(
            noise_cancellation=noise_cancellation.BVC(),
        ),
    )
    
    # Wait a moment for participant to connect
    await ctx.connect()
    
    # Wait for participant to fully connect
    import asyncio
    await asyncio.sleep(0.5)
    
    # SIMPLE SOLUTION: For demo purposes, set the name here
    # You can change this to your actual name for the video
    player_name = "Varshith"  # <-- CHANGE THIS TO YOUR NAME FOR THE VIDEO
    
    logger.info(f"👤 Using player name: {player_name}")
    
    # Send energetic TV show welcome message with player name
    await session.say(
        f"Ladies and gentlemen, welcome to IMPROV BATTLE! "
        f"I'm your host, and joining us today is {player_name}! "
        f"Give it up for {player_name}, everybody! "
        f"Here's how we play: Three rounds of pure improv! "
        f"I give you wild scenarios, you perform them, I react! "
        f"Just say 'end scene' when you're done! "
        f"Alright {player_name}, you ready? Let's do this!"
    )

    logger.info("🎭 Improv Battle agent connected and ready")


if __name__ == "__main__":
    cli.run_app(WorkerOptions(entrypoint_fnc=entrypoint, prewarm_fnc=prewarm))
