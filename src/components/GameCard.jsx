function GameCard({ round, opponent, opponentAbbr, location, date, result, score, note, link }) {
  return (
    <div className={`card ${result === 'W' ? 'win' : 'loss'}`}>
      <div className="card-round">{round}</div>
      <div className="card-matchup">
        <span className="team knicks">NYK</span>
        <span className="vs">vs</span>
        <span className="team opponent">{opponentAbbr}</span>
      </div>
      <div className="card-score">{score}</div>
      <div className={`card-result ${result === 'W' ? 'win-label' : 'loss-label'}`}>
        {result === 'W' ? '● WIN' : '● LOSS'}
      </div>
      <div className="card-divider" />
      <div className="card-opponent">vs {opponent}</div>
      <div className="card-location">📍 {location}</div>
      <div className="card-date">📅 {date}</div>
      <p className="card-note">{note}</p>
      <a href={link} target="_blank" rel="noreferrer" className="card-link">
        View Game →
      </a>
    </div>
  )
}

export default GameCard