import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────
type Tier = 0 | 1 | 2 | 3 | 4 | 5;

interface Player {
  name: string;
  tier: Tier;
  score: number;
}

type GameState = "name" | "password" | "result" | "endgame";

// ─── Constants ────────────────────────────────────────────────────────────────
const TIERS = [
  {
    id: 0,
    name: "Keyboard Smasher",
    emoji: "💀",
    range: "0–15",
    color: "#FF4444",
    glow: "rgba(255,68,68,0.4)",
    tagline: "Your password is basically 'password123'. Yikes.",
  },
  {
    id: 1,
    name: "Predictable Pandas",
    emoji: "🐼",
    range: "16–30",
    color: "#FF8C00",
    glow: "rgba(255,140,0,0.4)",
    tagline: "A hacker's lunch break. Not great.",
  },
  {
    id: 2,
    name: "Tricky Foxes",
    emoji: "🦊",
    range: "31–50",
    color: "#FFD700",
    glow: "rgba(255,215,0,0.4)",
    tagline: "Decent effort, but still crackable.",
  },
  {
    id: 3,
    name: "Cyber Tigers",
    emoji: "🐯",
    range: "51–65",
    color: "#00E5FF",
    glow: "rgba(0,229,255,0.4)",
    tagline: "Getting serious! Most hackers would move on.",
  },
  {
    id: 4,
    name: "Password Wizards",
    emoji: "🧙",
    range: "66–80",
    color: "#B65CFF",
    glow: "rgba(182,92,255,0.4)",
    tagline: "Impressive! You've got the skills.",
  },
  {
    id: 5,
    name: "GOD of Passwords",
    emoji: "⚡👑",
    range: "81–100",
    color: "#FF3FD2",
    glow: "rgba(255,63,210,0.4)",
    tagline: "Unhackable. You are a legend.",
  },
];

// ─── Password Scoring Logic ───────────────────────────────────────────────────
function scorePassword(password: string): number {
  if (!password) return 0;
  let score = 0;
  const len = password.length;

  if (len >= 16) score += 25;
  else if (len >= 12) score += 20;
  else if (len >= 10) score += 15;
  else if (len >= 8) score += 10;
  else if (len >= 6) score += 5;

  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSymbol = /[!@#$%^&*()_+\-=[\]{};':"|,.<>/?`~\\]/.test(password);

  if (hasLower) score += 10;
  if (hasUpper) score += 15;
  if (hasNumber) score += 10;
  if (hasSymbol) score += 20;

  if (hasLower && hasUpper && hasNumber && hasSymbol) score += 20;

  return Math.min(100, score);
}

function getTier(score: number): Tier {
  if (score >= 81) return 5;
  if (score >= 66) return 4;
  if (score >= 51) return 3;
  if (score >= 31) return 2;
  if (score >= 16) return 1;
  return 0;
}

// ─── Sub-components ───────────────────────────────────────────────────────────
function StrengthMeter({ score }: { score: number }) {
  const tier = getTier(score);
  const tierInfo = TIERS[tier];

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span
          className="text-xs font-orbitron uppercase tracking-widest"
          style={{ color: tierInfo.color }}
        >
          {tierInfo.emoji} {tierInfo.name}
        </span>
        <span
          className="text-xs font-rajdhani"
          style={{ color: tierInfo.color }}
        >
          {score}/100
        </span>
      </div>
      <div className="h-2 rounded-full bg-white/5 overflow-hidden border border-white/10">
        <motion.div
          className="h-full rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          style={{
            background: `linear-gradient(90deg, ${tierInfo.color}88, ${tierInfo.color})`,
            boxShadow: `0 0 8px ${tierInfo.glow}`,
          }}
        />
      </div>
    </div>
  );
}

function TierBadge({
  tier,
  compact = false,
}: { tier: (typeof TIERS)[number]; compact?: boolean }) {
  return (
    <div
      className={`card-cyber rounded-lg flex flex-col items-center ${
        compact ? "p-2 gap-1" : "p-3 gap-2"
      }`}
      style={{
        borderColor: `${tier.color}55`,
        boxShadow: `0 0 10px ${tier.glow.replace("0.4", "0.2")}`,
      }}
    >
      <span className={compact ? "text-xl" : "text-2xl"}>{tier.emoji}</span>
      <div className="text-center">
        <div
          className="font-orbitron uppercase leading-tight"
          style={{
            color: tier.color,
            fontSize: compact ? "0.5rem" : "0.6rem",
            letterSpacing: "0.05em",
          }}
        >
          {tier.name}
        </div>
        {!compact && (
          <div className="text-xs mt-0.5" style={{ color: `${tier.color}99` }}>
            Score {tier.range}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── GOD-Level Password Guide ─────────────────────────────────────────────────
const GOD_TIPS = [
  {
    icon: "📏",
    rule: "Use at least 16 characters",
    detail:
      "Length is your #1 weapon. Every extra char multiplies crack time exponentially.",
  },
  {
    icon: "🔀",
    rule: "Mix UPPERCASE + lowercase letters",
    detail: "Case variation doubles the search space hackers must brute-force.",
  },
  {
    icon: "🔢",
    rule: "Add numbers throughout — not just at the end",
    detail:
      "Sprinkling digits inside the password defeats common substitution rules.",
  },
  {
    icon: "⚡",
    rule: "Scatter symbols (!@#$%^&*) everywhere",
    detail:
      "One symbol buried mid-password is worth more than three tacked at the end.",
  },
  {
    icon: "🚫",
    rule: "Avoid dictionary words, names, or dates",
    detail:
      "Hackers run dictionary attacks first. 'Fluffy2003' falls in seconds.",
  },
  {
    icon: "📖",
    rule: "Use a passphrase: random words strung together",
    detail:
      'e.g. "Correct-Horse-Battery-Staple-77!" — easy to remember, brutal to crack.',
  },
  {
    icon: "🔄",
    rule: "Never reuse passwords across sites",
    detail:
      "One breach exposes every account if you recycle. Treat each site as unique.",
  },
  {
    icon: "🗄️",
    rule: "Use a password manager",
    detail:
      "Let it generate and store 128-bit chaos. You only remember one master key.",
  },
];

function GodLevelGuide() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className="rounded-2xl overflow-hidden"
      style={{
        border: "1px solid rgba(0,229,255,0.35)",
        boxShadow:
          "0 0 32px rgba(0,229,255,0.18), 0 0 80px rgba(0,229,255,0.07), inset 0 0 40px rgba(0,229,255,0.04)",
        background: "rgba(0,10,18,0.85)",
      }}
      data-ocid="endgame.panel"
    >
      {/* Header bar */}
      <div
        className="px-6 py-4"
        style={{
          background:
            "linear-gradient(135deg, rgba(0,229,255,0.12) 0%, rgba(0,229,255,0.04) 100%)",
          borderBottom: "1px solid rgba(0,229,255,0.2)",
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded flex items-center justify-center text-base flex-shrink-0"
            style={{
              background: "rgba(0,229,255,0.15)",
              border: "1px solid rgba(0,229,255,0.4)",
              boxShadow: "0 0 12px rgba(0,229,255,0.3)",
            }}
          >
            ⚡
          </div>
          <div>
            <h3
              className="font-orbitron font-black uppercase tracking-widest text-sm md:text-base leading-tight"
              style={{
                color: "#00E5FF",
                textShadow:
                  "0 0 14px rgba(0,229,255,0.7), 0 0 32px rgba(0,229,255,0.35)",
              }}
            >
              HOW TO FORGE A GOD-LEVEL PASSWORD
            </h3>
            <p
              className="font-rajdhani text-xs uppercase tracking-widest mt-0.5"
              style={{ color: "rgba(0,229,255,0.5)" }}
            >
              The Hacker Codex · 8 Sacred Commandments
            </p>
          </div>
          <div className="ml-auto text-2xl">👑</div>
        </div>
      </div>

      {/* Tips grid */}
      <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-3">
        {GOD_TIPS.map((tip, i) => (
          <motion.div
            key={tip.rule}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + i * 0.07 }}
            className="flex gap-3 rounded-xl p-3 group"
            style={{
              background: "rgba(0,229,255,0.04)",
              border: "1px solid rgba(0,229,255,0.1)",
              transition: "border-color 0.2s, box-shadow 0.2s",
            }}
          >
            {/* Cyan accent marker */}
            <div className="flex-shrink-0 flex flex-col items-center gap-1 pt-0.5">
              <span className="text-lg leading-none">{tip.icon}</span>
              <div
                className="w-px flex-1 min-h-[16px]"
                style={{ background: "rgba(0,229,255,0.15)" }}
              />
            </div>
            <div>
              <div
                className="font-orbitron text-xs font-bold uppercase tracking-wide leading-snug"
                style={{ color: "#00E5FF" }}
              >
                {tip.rule}
              </div>
              <p
                className="font-rajdhani text-xs mt-1 leading-relaxed"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                {tip.detail}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer tagline */}
      <div
        className="px-6 py-3 text-center"
        style={{ borderTop: "1px solid rgba(0,229,255,0.1)" }}
      >
        <p
          className="font-orbitron text-[0.6rem] uppercase tracking-[0.2em]"
          style={{ color: "rgba(0,229,255,0.35)" }}
        >
          ⚡ Apply all 8 rules · Achieve GOD tier · Remain Unhackable ⚡
        </p>
      </div>
    </motion.div>
  );
}

// ─── Game Screens ─────────────────────────────────────────────────────────────
function NameEntry({ onNext }: { onNext: (name: string) => void }) {
  const [name, setName] = useState("");
  const trimmed = name.trim();

  return (
    <motion.div
      key="name-screen"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md mx-auto"
    >
      <div
        className="card-cyber rounded-2xl p-8 space-y-6 neon-border-cyan"
        data-ocid="name.card"
      >
        <div className="text-center space-y-2">
          <div className="text-4xl">🎯</div>
          <h2 className="font-orbitron text-xl font-bold uppercase tracking-wider neon-text-cyan">
            Enter Your Name
          </h2>
          <p className="font-rajdhani text-muted-foreground text-sm tracking-wide">
            Identify yourself, contestant.
          </p>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="player-name"
            className="font-orbitron text-xs uppercase tracking-widest text-muted-foreground"
          >
            Contestant Name
          </label>
          <input
            id="player-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && trimmed && onNext(trimmed)}
            placeholder="Your name here..."
            className="w-full px-4 py-3 rounded-lg font-rajdhani text-base tracking-wide
              bg-white/5 border border-white/10 outline-none transition-all duration-200
              focus:border-[#00E5FF] focus:shadow-[0_0_12px_rgba(0,229,255,0.3)]
              placeholder:text-white/20 text-foreground"
            data-ocid="name.input"
          />
        </div>

        <button
          type="button"
          onClick={() => trimmed && onNext(trimmed)}
          disabled={!trimmed}
          className="w-full py-3 rounded-lg btn-cyber disabled:opacity-40 disabled:cursor-not-allowed
            border border-[#00E5FF] text-[#00E5FF] bg-[#00E5FF]/10
            hover:bg-[#00E5FF]/20 hover:shadow-[0_0_20px_rgba(0,229,255,0.4)]"
          data-ocid="name.primary_button"
        >
          ENTER THE ARENA ⚡
        </button>
      </div>
    </motion.div>
  );
}

function PasswordEntry({
  playerName,
  onSubmit,
  onEndGame,
}: {
  playerName: string;
  onSubmit: (score: number) => void;
  onEndGame: () => void;
}) {
  const [password, setPassword] = useState("");
  const score = scorePassword(password);

  const handleSubmit = () => {
    if (!password) return;
    onSubmit(score);
  };

  return (
    <motion.div
      key="password-screen"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md mx-auto"
    >
      <div
        className="card-cyber rounded-2xl p-8 space-y-6 neon-border-cyan"
        data-ocid="password.card"
      >
        <div className="text-center space-y-1">
          <p className="font-orbitron text-xs uppercase tracking-widest text-muted-foreground">
            Contestant
          </p>
          <h2 className="font-orbitron text-2xl font-black uppercase tracking-wide neon-text-cyan">
            {playerName}
          </h2>
          <p className="font-rajdhani text-muted-foreground text-sm">
            Craft your ultimate password below
          </p>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="password-input"
            className="font-orbitron text-xs uppercase tracking-widest text-muted-foreground"
          >
            Your Password
          </label>
          <input
            id="password-input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Type your password..."
            className="w-full px-4 py-3 rounded-lg font-rajdhani text-base tracking-wide
              bg-white/5 border border-white/10 outline-none transition-all duration-200
              focus:border-[#00E5FF] focus:shadow-[0_0_12px_rgba(0,229,255,0.3)]
              placeholder:text-white/20 text-foreground"
            data-ocid="password.input"
            autoComplete="new-password"
          />
        </div>

        {password.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-1"
          >
            <StrengthMeter score={score} />
          </motion.div>
        )}

        <div className="space-y-3">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!password}
            className="w-full py-3 rounded-lg btn-cyber disabled:opacity-40 disabled:cursor-not-allowed
              border border-[#00E5FF] text-[#00E5FF] bg-[#00E5FF]/10
              hover:bg-[#00E5FF]/20 hover:shadow-[0_0_20px_rgba(0,229,255,0.4)]"
            data-ocid="password.submit_button"
          >
            SUBMIT PASSWORD 🔐
          </button>
          <button
            type="button"
            onClick={onEndGame}
            className="w-full py-2.5 rounded-lg btn-cyber
              border border-[#FF3FD2]/60 text-[#FF3FD2] bg-[#FF3FD2]/5
              hover:bg-[#FF3FD2]/15 hover:shadow-[0_0_16px_rgba(255,63,210,0.3)]"
            data-ocid="password.end_game_button"
          >
            END GAME 🏁
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function ResultScreen({
  playerName,
  tier,
  score,
  onNext,
  onEndGame,
}: {
  playerName: string;
  tier: Tier;
  score: number;
  onNext: () => void;
  onEndGame: () => void;
}) {
  const tierInfo = TIERS[tier];

  return (
    <motion.div
      key="result-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-lg mx-auto"
    >
      <div
        className="card-cyber rounded-2xl p-8 space-y-6"
        style={{
          borderColor: `${tierInfo.color}66`,
          boxShadow: `0 0 30px ${tierInfo.glow}, inset 0 0 30px ${tierInfo.glow.replace("0.4", "0.03")}`,
        }}
        data-ocid="result.card"
      >
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="text-center space-y-3"
        >
          <div className="text-7xl">{tierInfo.emoji}</div>
          <div>
            <p className="font-orbitron text-xs uppercase tracking-widest text-muted-foreground mb-1">
              {playerName} has been ranked:
            </p>
            <h2
              className="font-orbitron text-3xl font-black uppercase tracking-wide"
              style={{
                color: tierInfo.color,
                textShadow: `0 0 20px ${tierInfo.glow}`,
              }}
            >
              {tierInfo.name}
            </h2>
          </div>
          <div
            className="inline-block px-4 py-1.5 rounded-full font-orbitron text-sm font-bold"
            style={{
              background: `${tierInfo.color}22`,
              border: `1px solid ${tierInfo.color}55`,
              color: tierInfo.color,
            }}
          >
            SCORE: {score} / 100
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <p
            className="font-rajdhani text-lg"
            style={{ color: `${tierInfo.color}cc` }}
          >
            "{tierInfo.tagline}"
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="space-y-3"
        >
          <button
            type="button"
            onClick={onNext}
            className="w-full py-3 rounded-lg btn-cyber
              border border-[#00E5FF] text-[#00E5FF] bg-[#00E5FF]/10
              hover:bg-[#00E5FF]/20 hover:shadow-[0_0_20px_rgba(0,229,255,0.4)]"
            data-ocid="result.primary_button"
          >
            NEXT CONTESTANT ➡️
          </button>
          <button
            type="button"
            onClick={onEndGame}
            className="w-full py-2.5 rounded-lg btn-cyber
              border border-[#FF3FD2]/60 text-[#FF3FD2] bg-[#FF3FD2]/5
              hover:bg-[#FF3FD2]/15 hover:shadow-[0_0_16px_rgba(255,63,210,0.3)]"
            data-ocid="result.end_game_button"
          >
            END GAME & SEE RESULTS 🏆
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}

function EndGameScreen({
  players,
  onPlayAgain,
}: {
  players: Player[];
  onPlayAgain: () => void;
}) {
  const grouped = TIERS.slice()
    .reverse()
    .map((tierInfo) => ({
      tierInfo,
      players: players.filter((p) => p.tier === tierInfo.id),
    }))
    .filter((g) => g.players.length > 0);

  return (
    <motion.div
      key="endgame-screen"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-2xl mx-auto space-y-6"
    >
      {/* Leaderboard card */}
      <div
        className="card-cyber rounded-2xl p-8 space-y-6 neon-border-magenta"
        data-ocid="endgame.card"
      >
        <div className="text-center space-y-2">
          <div className="text-5xl">🏆</div>
          <h2 className="font-orbitron text-2xl font-black uppercase tracking-wide neon-text-magenta">
            Final Results
          </h2>
          <p className="font-rajdhani text-muted-foreground">
            {players.length} contestant{players.length !== 1 ? "s" : ""}{" "}
            competed
          </p>
        </div>

        {grouped.length === 0 ? (
          <div className="text-center py-8" data-ocid="endgame.empty_state">
            <p className="font-rajdhani text-muted-foreground">
              No players yet.
            </p>
          </div>
        ) : (
          <div className="space-y-4" data-ocid="endgame.list">
            {grouped.map(({ tierInfo, players: tierPlayers }, gi) => (
              <motion.div
                key={tierInfo.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: gi * 0.1 }}
                className="rounded-xl overflow-hidden"
                style={{
                  border: `1px solid ${tierInfo.color}44`,
                  boxShadow: `0 0 15px ${tierInfo.glow.replace("0.4", "0.15")}`,
                }}
                data-ocid={`endgame.item.${gi + 1}`}
              >
                <div
                  className="px-4 py-2.5 flex items-center gap-3"
                  style={{ background: `${tierInfo.color}22` }}
                >
                  <span className="text-2xl">{tierInfo.emoji}</span>
                  <div>
                    <div
                      className="font-orbitron text-sm font-bold uppercase tracking-wide"
                      style={{ color: tierInfo.color }}
                    >
                      {tierInfo.name}
                    </div>
                    <div
                      className="font-rajdhani text-xs"
                      style={{ color: `${tierInfo.color}99` }}
                    >
                      {tierPlayers.length} player
                      {tierPlayers.length !== 1 ? "s" : ""}
                    </div>
                  </div>
                </div>
                <div className="px-4 py-2 space-y-1.5 bg-black/20">
                  {tierPlayers
                    .sort((a, b) => b.score - a.score)
                    .map((player, pi) => (
                      <div
                        key={`${player.name}-${pi}`}
                        className="flex items-center justify-between py-1"
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className="font-orbitron text-xs"
                            style={{ color: `${tierInfo.color}88` }}
                          >
                            {String(pi + 1).padStart(2, "0")}
                          </span>
                          <span className="font-rajdhani text-sm text-foreground font-semibold">
                            {player.name}
                          </span>
                        </div>
                        <span
                          className="font-orbitron text-xs"
                          style={{ color: tierInfo.color }}
                        >
                          {player.score}pts
                        </span>
                      </div>
                    ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={onPlayAgain}
          className="w-full py-3 rounded-lg btn-cyber
            border border-[#FF3FD2] text-[#FF3FD2] bg-[#FF3FD2]/10
            hover:bg-[#FF3FD2]/20 hover:shadow-[0_0_24px_rgba(255,63,210,0.5)]"
          data-ocid="endgame.primary_button"
        >
          PLAY AGAIN 🔄
        </button>
      </div>

      {/* GOD-Level Password Guide */}
      <GodLevelGuide />
    </motion.div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [gameState, setGameState] = useState<GameState>("name");
  const [players, setPlayers] = useState<Player[]>([]);
  const [currentName, setCurrentName] = useState("");
  const [lastResult, setLastResult] = useState<{
    tier: Tier;
    score: number;
  } | null>(null);

  const handleNameSubmit = (name: string) => {
    setCurrentName(name);
    setGameState("password");
  };

  const handlePasswordSubmit = (score: number) => {
    const tier = getTier(score);
    const player: Player = { name: currentName, tier, score };
    setPlayers((prev) => [...prev, player]);
    setLastResult({ tier, score });
    setGameState("result");
  };

  const handleNextContestant = () => {
    setCurrentName("");
    setLastResult(null);
    setGameState("name");
  };

  const handleEndGame = () => {
    setGameState("endgame");
  };

  const handlePlayAgain = () => {
    setPlayers([]);
    setCurrentName("");
    setLastResult(null);
    setGameState("name");
  };

  return (
    <div
      className="relative min-h-screen"
      style={{ backgroundColor: "#070A0D" }}
    >
      <div className="grid-bg" />
      <div className="scanlines" />

      <div
        className="fixed pointer-events-none"
        style={{
          top: "-20%",
          left: "-10%",
          width: "50%",
          height: "50%",
          background:
            "radial-gradient(ellipse, rgba(0,229,255,0.05) 0%, transparent 70%)",
          zIndex: 0,
        }}
      />
      <div
        className="fixed pointer-events-none"
        style={{
          bottom: "-20%",
          right: "-10%",
          width: "50%",
          height: "50%",
          background:
            "radial-gradient(ellipse, rgba(182,92,255,0.05) 0%, transparent 70%)",
          zIndex: 0,
        }}
      />

      <div className="relative z-10">
        <header className="border-b border-[#00E5FF]/15 bg-black/30 backdrop-blur-sm">
          <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded border border-[#00E5FF]/40 flex items-center justify-center">
                <span className="text-sm">🔐</span>
              </div>
              <div>
                <div className="font-orbitron text-xs font-bold uppercase tracking-widest neon-text-cyan">
                  CyberSec Showdown
                </div>
                <div className="font-orbitron text-[0.55rem] uppercase tracking-widest text-muted-foreground">
                  Who Can Make The Strongest Password
                </div>
              </div>
            </div>
            {players.length > 0 && (
              <div className="font-orbitron text-xs text-muted-foreground">
                <span className="neon-text-cyan">{players.length}</span>{" "}
                contestant{players.length !== 1 ? "s" : ""}
              </div>
            )}
          </div>
        </header>

        {gameState !== "endgame" && (
          <div className="text-center py-8 px-4">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-orbitron text-2xl md:text-4xl font-black uppercase tracking-wide leading-tight"
            >
              <span className="neon-text-cyan">CYBERSEC</span>
              <br />
              <span className="text-foreground">SHOWDOWN</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="font-rajdhani text-muted-foreground text-sm tracking-widest uppercase mt-2"
            >
              Create the Ultimate Password!
            </motion.p>
          </div>
        )}

        <main className="max-w-4xl mx-auto px-4 pb-8">
          <AnimatePresence mode="wait">
            {gameState === "name" && (
              <NameEntry key="name" onNext={handleNameSubmit} />
            )}
            {gameState === "password" && (
              <PasswordEntry
                key="password"
                playerName={currentName}
                onSubmit={handlePasswordSubmit}
                onEndGame={handleEndGame}
              />
            )}
            {gameState === "result" && lastResult && (
              <ResultScreen
                key="result"
                playerName={currentName}
                tier={lastResult.tier}
                score={lastResult.score}
                onNext={handleNextContestant}
                onEndGame={handleEndGame}
              />
            )}
            {gameState === "endgame" && (
              <EndGameScreen
                key="endgame"
                players={players}
                onPlayAgain={handlePlayAgain}
              />
            )}
          </AnimatePresence>

          {gameState !== "endgame" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-10"
            >
              <div className="text-center mb-4">
                <span className="font-orbitron text-xs uppercase tracking-widest text-muted-foreground">
                  Password Tiers Reference
                </span>
              </div>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                {TIERS.map((tier) => (
                  <TierBadge key={tier.id} tier={tier} compact />
                ))}
              </div>
            </motion.div>
          )}
        </main>

        <footer className="border-t border-[#00E5FF]/10 py-4 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="font-rajdhani text-xs text-muted-foreground">
              © {new Date().getFullYear()}. Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="neon-text-cyan hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
