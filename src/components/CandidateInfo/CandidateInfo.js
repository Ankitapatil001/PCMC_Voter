import { useState } from "react";
import "./CandidateInfo.css";
import candidates from "../../data/candidates";

function CandidateInfo({ setView, defaultWard = "All" }) {
  const [selectedWard, setSelectedWard] = useState(defaultWard);

  const wards = ["All", "Ward 8", "Ward 10", "Ward 12", "Ward 15"];

  const filteredCandidates =
    selectedWard === "All"
      ? candidates
      : candidates.filter((c) => c.ward === selectedWard);

  return (
    <div className="candidate-page">
      {/* Header */}
      <div className="candidate-header">
        <h2>Candidate Information</h2>

        <p className="filter-title">Filter by Ward</p>
        <div className="ward-buttons">
          {wards.map((ward) => (
            <button
              key={ward}
              className={selectedWard === ward ? "active" : ""}
              onClick={() => setSelectedWard(ward)}
            >
              {ward === "All" ? "All Wards" : ward}
            </button>
          ))}
        </div>
      </div>

      {/* Cards */}
      <div className="candidate-grid">
        {filteredCandidates.map((c, index) => (
          <div className="candidate-card" key={index}>
            <div className="avatar">{c.initials}</div>

            <h3>{c.name}</h3>
            <p className="ward">{c.ward}</p>

            <div className={`party ${c.partyClass}`}>
              {c.party}
            </div>

            {/* <button className="view-btn">View Profile</button> */}
          </div>
        ))}
      </div>

      {/* Cancel */}
      <div className="cancel-wrap">
        <button className="cancel-btn" onClick={() => setView("")}>
          Cancel
        </button>
      </div>
    </div>
  );
}

export default CandidateInfo;
