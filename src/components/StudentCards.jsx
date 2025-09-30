// src/components/StudentCards.jsx
import React, { useState } from "react";

const students = [
  {
    name: "Kvitoslava Shunevich",
    email: "kvitoslava.shunevich@example.com",
    phone: "(068) M76-3812",
    address: "Mikoli Zerova 2175, Dolinska, Kirovogradska, Ukraine",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Jorge Deschamps",
    email: "jorge.deschamps@example.com",
    phone: "077 614 23 66",
    address: "Place de L'Église 4913, Schupfart, Fribourg, Switzerland",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    name: "Roswitha Straub",
    email: "roswitha.straub@example.com",
    phone: "0812-2999318",
    address: "Gartenstraße 7076, Bad Salzuflen, Sachsen, Germany",
    image: "https://randomuser.me/api/portraits/women/46.jpg",
  },
];

// Utility: check if color is dark or light
function getTextColor(bgColor) {
  const hex = bgColor.replace("#", "");
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000; // formula
  return brightness > 128 ? "#000000" : "#ffffff"; // light bg → black text, dark bg → white text
}

export default function StudentCards() {
  const [bgColor, setBgColor] = useState("#ffffff");

  const textColor = getTextColor(bgColor);

  return (
    <div className="container py-5">
      {/* Color Picker */}
      <div className="mb-4 d-flex align-items-center gap-2">
        <label className="fw-bold" style={{ color: "white"  }}>Pick Background:</label>
        <input
          type="color"
          value={bgColor}
          onChange={(e) => setBgColor(e.target.value)}
          className="form-control form-control-color"
        />
      </div>

      {/* Cards Row */}
      <div className="row g-4">
        {students.map((student, i) => (
          <div className="col-12 col-md-6 col-lg-4" key={i}>
            <div
              className="card shadow h-100"
              style={{ backgroundColor: bgColor, color: textColor }}
            >
              <div className="card-body text-center">
                <img
                  src={student.image}
                  alt={student.name}
                  className="rounded-circle border border-3 mb-3"
                  style={{
                    width: "80px",
                    height: "80px",
                    objectFit: "cover",
                    borderColor: textColor,
                  }}
                />
                <h5 className="card-title">{student.name}</h5>
                <p className="card-text">
                  <strong>Email:</strong> {student.email}
                </p>
                <p className="card-text">
                  <strong>Phone:</strong> {student.phone}
                </p>
                <p className="card-text">
                  <strong>Address:</strong> {student.address}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
