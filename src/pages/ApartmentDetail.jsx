import { Link, useParams } from "react-router-dom";
import apartments from "../../public/apartments.json";

export default function ApartmentDetail() {
  const { id } = useParams();
  const apartment = apartments.find((apt) => apt.id === Number(id));

  if (!apartment) return <p>Apartment not found</p>;

  return (
    <div className="apartment-detail">
      <div className="div">
        <Link to="/">← Back</Link>
        <h2 className="deth">{apartment.title}</h2>
        <img
          src={apartment.image}
          alt={apartment.title}
          className="detail-img"
        />
        <p>{apartment.description}</p>
        <p>${apartment.price} / Night</p>
        <button>Book Now</button>
      </div>
    </div>
  );
}
