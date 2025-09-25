import { useState } from "react";
import { Link } from "react-router-dom";
import apartments from "../../public/apartments.json";

export default function HomePage() {
  const [checkIn, setin] = useState("");
  const [checkOut, setout] = useState("");
  const [src, setSrc] = useState("");
  const [sort, setSort] = useState("asc");

  const filtered = apartments.filter((ap) => {
    const matchesSearch = ap.title?.toLowerCase().includes(src.toLowerCase());

    if (!checkIn || !checkOut) return matchesSearch;

    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);

    const isAvailable = ap.available?.some((range) => {
      const start = new Date(range.start);
      const end = new Date(range.end);
      return checkInDate >= start && checkOutDate <= end;
    });

    return matchesSearch && isAvailable;
  });

  filtered.sort((a, b) => {
    const priceA = Number(a.price);
    const priceB = Number(b.price);
    return sort === "asc" ? priceA - priceB : priceB - priceA;
  });

  return (
    <div className="main-con">
      <div className="h">
        <h1>
          <img
            src="https://avatars.mds.yandex.net/i?id=ea93fde25d49f0d268c91dc8c25467c3_l-4766966-images-thumbs&ref=rim&n=13&w=768&h=768"
            className="logo"
          />
          AirBnb
        </h1>
      </div>
      <div className="in">
        <div className="inputs">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="opt"
          >
            <option value="asc">Price: Low to High</option>
            <option value="desc">Price: High to Low</option>
          </select>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setin(e.target.value)}
          />
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setout(e.target.value)}
          />
          <input
            type="text"
            placeholder="Search..."
            value={src}
            onChange={(e) => setSrc(e.target.value)}
          />
        </div>
      </div>

      <div className="cards">
        {filtered.map((apt) => (
          <div key={apt.id} className="card">
            <div>
              <img src={apt.image} alt={apt.title} className="card-img" />
            </div>
            <div className="cnt">
              <h2>{apt.title}</h2>
              <p>{apt.description}</p>
              <p>${apt.price} / Night </p>
              <Link to={`/apartment/${apt.id}`}>
                <button className="det-btn">View Details</button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
