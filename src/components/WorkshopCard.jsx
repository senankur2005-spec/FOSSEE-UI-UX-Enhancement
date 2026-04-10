function WorkshopCard({ title, description, date, onRegister }) {
  return (
    <div className="workshop-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <span>{date}</span>

      <a
        href="#register"
        className="card-btn"
        onClick={() => onRegister(title)}
      >
        Register Now
      </a>
    </div>
  );
}

export default WorkshopCard;