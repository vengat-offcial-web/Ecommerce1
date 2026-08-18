import "./Mobile.css";

function Mobile(props) {
  return (
    <div className="mobile-container">
      <img src={props.image} alt={props.MobileName} />

      <p className="mobile-name">{props.MobileName}</p>

      <p className="mobile-price">₹{props.Price}</p>

      <p className={`stock ${props.inStock ? "instock" : "outstock"}`}>
        {props.inStock ? "In Stock" : "Out Of Stock"}
      </p>

      <button
        className="delete-btn"
        onClick={() => props.deleted(props.id)}
      >
        Delete
      </button>
    </div>
  );
}

export default Mobile;