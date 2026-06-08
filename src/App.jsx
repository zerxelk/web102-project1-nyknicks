import './App.css'
import GameCard from './components/GameCard'
import knicksLogo from './assets/nyknicks.png'

const games = [
  {
    round: "R1 · Game 1",
    opponent: "Atlanta Hawks",
    opponentAbbr: "ATL",
    location: "MSG, New York",
    date: "April 18, 2026",
    result: "W",
    score: "113–102",
    note: "Jalen Brunson drops 31 in a dominant opener",
    link: "https://www.nba.com/game/atl-vs-nyk-0042501183",
  },
  {
    round: "R1 · Game 2",
    opponent: "Atlanta Hawks",
    opponentAbbr: "ATL",
    location: "MSG, New York",
    date: "April 20, 2026",
    result: "L",
    score: "106–107",
    note: "Hawks steal one in a nail-biter at the Garden",
    link: "https://www.nba.com/game/atl-vs-nyk-0042501182",
  },
  {
    round: "R1 · Game 3",
    opponent: "Atlanta Hawks",
    opponentAbbr: "ATL",
    location: "State Farm Arena, Atlanta",
    date: "April 23, 2026",
    result: "L",
    score: "108–109",
    note: "Another one-possession heartbreaker on the road",
    link: "https://www.nba.com/game/nyk-vs-atl-0042501184",
  },
  {
    round: "R1 · Game 4",
    opponent: "Atlanta Hawks",
    opponentAbbr: "ATL",
    location: "State Farm Arena, Atlanta",
    date: "April 25, 2026",
    result: "W",
    score: "114–98",
    note: "Knicks bounce back with a commanding road win",
    link: "https://www.nba.com/game/nyk-vs-atl-0042501180",
  },
  {
    round: "R1 · Game 5",
    opponent: "Atlanta Hawks",
    opponentAbbr: "ATL",
    location: "MSG, New York",
    date: "April 28, 2026",
    result: "W",
    score: "126–97",
    note: "Garden erupts as Knicks take a 3-2 series lead",
    link: "https://www.nba.com/game/atl-vs-nyk-0042501181",
  },
  {
    round: "R1 · Game 6",
    opponent: "Atlanta Hawks",
    opponentAbbr: "ATL",
    location: "State Farm Arena, Atlanta",
    date: "April 30, 2026",
    result: "W",
    score: "140–89",
    note: "Series-clinching blowout — Knicks advance!",
    link: "https://www.nba.com/game/nyk-vs-atl-0042501182",
  },
  {
    round: "R2 · Game 1",
    opponent: "Philadelphia 76ers",
    opponentAbbr: "PHI",
    location: "MSG, New York",
    date: "May 4, 2026",
    result: "W",
    score: "137–98",
    note: "Statement game — Knicks demolish Philly to open semis",
    link: "https://www.nba.com/game/phi-vs-nyk-0042501293",
  },
  {
    round: "R2 · Game 4",
    opponent: "Philadelphia 76ers",
    opponentAbbr: "PHI",
    location: "Wells Fargo Center, Philadelphia",
    date: "May 10, 2026",
    result: "W",
    score: "144–114",
    note: "Knicks sweep the 76ers — ECF bound!",
    link: "https://www.nba.com/game/nyk-vs-phi-0042501290",
  },
  {
    round: "ECF · Game 1",
    opponent: "Cleveland Cavaliers",
    opponentAbbr: "CLE",
    location: "MSG, New York",
    date: "May 19, 2026",
    result: "W",
    score: "115–104",
    note: "Knicks open the ECF strong at home",
    link: "https://www.nba.com/game/cle-vs-nyk-0042501348",
  },
  {
    round: "Finals · Game 1",
    opponent: "San Antonio Spurs",
    opponentAbbr: "SAS",
    location: "Frost Bank Center, San Antonio",
    date: "June 3, 2026",
    result: "W",
    score: "105–95",
    note: "Knicks steal home court in Game 1 of the NBA Finals!",
    link: "https://www.nba.com/game/nyk-vs-sas-0042501422",
  },
]

function App() {
  return (
    <div className="app">
      <header className="header">
        <img src={knicksLogo} alt="NY Knicks" className="header-logo-img" />
        <h1>NEW YORK KNICKS</h1>
        <p className="subtitle">2026 NBA Playoffs · Road to the Championship</p>
        <div className="series-badge">🏆 NBA Finals — NYK leads 2-0</div>
      </header>
      <main className="board">
        {games.map((game, index) => (
          <GameCard key={index} {...game} />
        ))}
      </main>
    </div>
  )
}

export default App