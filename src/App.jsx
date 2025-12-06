import React, { useState, useEffect } from 'react';

/**
 * Full App.jsx for Rivulet Bet (casino site)
 * - Self-contained, no external libraries required
 * - Simple wallet, game list, and a demo 'Play' interaction
 * - Replace or integrate into your existing project as needed
 *
 * Notes for integration:
 * - This component uses modern React (hooks).
 * - Styling is simple inline + utility classes so it works whether you use Tailwind or plain CSS.
 * - If your project uses routing, place <App /> inside your router as desired.
 */

function Header({ balance }) {
  return (
    <header style={styles.header}>
      <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
        <img src="/logo192.png" alt="logo" style={{width:40,height:40}} />
        <h1 style={{margin:0}}>Rivulet Bet</h1>
      </div>
      <div style={{textAlign:'right'}}>
        <div style={{fontSize:12, opacity:0.8}}>Wallet balance</div>
        <div style={{fontWeight:700}}>${balance.toFixed(2)}</div>
      </div>
    </header>
  );
}

function GameCard({ game, onPlay }) {
  return (
    <div style={styles.card}>
      <img src={game.image || '/game-placeholder.png'} alt={game.title} style={styles.cardImg} />
      <h3 style={{margin: '8px 0'}}>{game.title}</h3>
      <p style={{margin: '4px 0 12px 0', color:'#555'}}>{game.description}</p>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div style={{fontWeight:700}}>{game.minBet ? `$${game.minBet} min` : ''}</div>
        <button onClick={() => onPlay(game)} style={styles.playBtn}>Play</button>
      </div>
    </div>
  );
}

export default function App() {
  const [balance, setBalance] = useState(100.00);
  const [games, setGames] = useState([]);
  const [message, setMessage] = useState('');
  const [playing, setPlaying] = useState(null);

  useEffect(() => {
    // Demo game list - replace with API call if you have one
    setGames([
      { id: 'slots', title: 'Neon Slots', description: 'Fast-paced 3-reel slot with big jackpots.', minBet: 0.5, image: '/slots.png' },
      { id: 'blackjack', title: 'Blackjack Classic', description: 'Beat the dealer with skill. 21 wins!', minBet: 1, image: '/blackjack.png' },
      { id: 'roulette', title: 'European Roulette', description: 'Place your bets on the wheel.', minBet: 0.25, image: '/roulette.png' },
    ]);
  }, []);

  function handlePlay(game) {
    // Demo play flow: ask user for bet (prompt used for quick demo)
    const betStr = window.prompt(`Enter your bet for ${game.title} (min $${game.minBet || 0.1}):`, String(game.minBet || 1));
    if (!betStr) return;
    const bet = parseFloat(betStr);
    if (isNaN(bet) || bet <= 0) {
      setMessage('Invalid bet amount.');
      return;
    }
    if (bet > balance) {
      setMessage('Insufficient balance. Please deposit more funds.');
      return;
    }
    if (game.minBet && bet < game.minBet) {
      setMessage(`Minimum bet for ${game.title} is $${game.minBet}.`);
      return;
    }

    // Simulate a simple gamble: 47% win => 2x payout, else lose bet
    setPlaying(game);
    setMessage(`Playing ${game.title}...`);
    setTimeout(() => {
      const win = Math.random() < 0.47;
      if (win) {
        const payout = bet * (1 + Math.round(Math.random()*3)); // variable payout multiplier
        setBalance(prev => prev + payout);
        setMessage(`You won $${payout.toFixed(2)} on ${game.title}!`);
      } else {
        setBalance(prev => prev - bet);
        setMessage(`You lost $${bet.toFixed(2)} on ${game.title}. Better luck next time.`);
      }
      setPlaying(null);
    }, 900);
  }

  function handleDeposit() {
    const amtStr = window.prompt('Enter deposit amount:', '50');
    if (!amtStr) return;
    const amt = parseFloat(amtStr);
    if (isNaN(amt) || amt <= 0) {
      setMessage('Invalid deposit amount.');
      return;
    }
    setBalance(prev => prev + amt);
    setMessage(`Deposited $${amt.toFixed(2)}.`);
  }

  function handleCashout() {
    const confirmed = window.confirm(`Cash out $${balance.toFixed(2)}?`);
    if (!confirmed) return;
    setMessage(`Cashed out $${balance.toFixed(2)}. Balance is now $0.00.`);
    setBalance(0);
  }

  return (
    <div style={styles.container}>
      <Header balance={balance} />
      <main style={styles.main}>
        <section style={styles.actions}>
          <button onClick={handleDeposit} style={styles.actionBtn}>Deposit</button>
          <button onClick={handleCashout} style={{...styles.actionBtn, background:'#ef4444'}}>Cash out</button>
        </section>

        <section>
          <h2 style={{marginTop:0}}>Featured Games</h2>
          <div style={styles.grid}>
            {games.map(g => (
              <GameCard key={g.id} game={g} onPlay={handlePlay} />
            ))}
          </div>
        </section>

        <section style={{marginTop:18}}>
          <h2>Status</h2>
          <div style={styles.messageBox}>
            <div style={{fontSize:14}}>{message || 'Ready to play — choose a game.'}</div>
            {playing && <div style={{fontSize:12, opacity:0.8}}>Playing {playing.title}...</div>}
          </div>
        </section>
      </main>

      <footer style={styles.footer}>
        <div>© {new Date().getFullYear()} Rivulet Bet — Demo site</div>
        <div style={{opacity:0.7, fontSize:13}}>This is a demo; integrate real backend for production.</div>
      </footer>
    </div>
  );
}

const styles = {
  container: {fontFamily: 'Inter, Roboto, system-ui, -apple-system, "Segoe UI", "Helvetica Neue", Arial', color:'#111', minHeight:'100vh', display:'flex', flexDirection:'column'},
  header: {display:'flex', justifyContent:'space-between', alignItems:'center', padding:'18px 24px', borderBottom:'1px solid #eee', background:'#fff'},
  main: {padding:24, flex:1, maxWidth:1100, margin:'0 auto', width:'100%'},
  actions: {display:'flex', gap:12, marginBottom:18},
  actionBtn: {padding:'10px 14px', borderRadius:8, border:'none', background:'#10b981', color:'#fff', cursor:'pointer', fontWeight:700},
  grid: {display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(240px, 1fr))', gap:16},
  card: {background:'#fff', border:'1px solid #eee', padding:16, borderRadius:12, boxShadow:'0 6px 18px rgba(20,20,40,0.03)'},
  cardImg: {width:'100%', height:120, objectFit:'cover', borderRadius:8, marginBottom:6, background:'#f4f4f6'},
  playBtn: {padding:'8px 12px', borderRadius:8, border:'none', background:'#2563eb', color:'#fff', cursor:'pointer', fontWeight:700},
  messageBox: {padding:12, borderRadius:8, border:'1px solid #f0f0f0', background:'#fafafa'},
  footer: {padding:18, textAlign:'center', borderTop:'1px solid #f2f2f2', background:'#fff'}
};
