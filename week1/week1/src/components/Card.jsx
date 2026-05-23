function Card({ heading, description }) {
  return (
    <div className="card">
      <h2>{heading}</h2>
      <p>{description}</p>
    </div>
  );
}

export default Card;