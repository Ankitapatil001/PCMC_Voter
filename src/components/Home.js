import { useState, useEffect, useRef } from "react";
import "./Home.css";
import bgImage from "../assets/background.jpg";
import voters from "../data/voters"; // Make sure this is the default export
import CandidateInfo from "./CandidateInfo/CandidateInfo";


function Home() {
  const [view, setView] = useState(""); // chatbot | voter | name | id | verified
  const [formData, setFormData] = useState({
    full_name: "",
    father_name: "",
    gender: "",
    age: "",
    area: "",
    society: "",
    voter_id: "",
  });
  const [result, setResult] = useState(null);

const isTextOnly = (value) => /^[a-zA-Z\s]*$/.test(value);

const isValidAge = (value) => {
  const age = Number(value);
  return age >= 18 && age <= 100;
};

const isValidGender = (value) => {
  const validGenders = ["male", "female", "transgender"];
  return validGenders.includes(value.toLowerCase());
};

const handleAgeBlur = () => {
  if (!formData.age) return;

  const age = Number(formData.age);
  if (age < 18 || age > 100) {
    alert("❌ Age must be between 18 and 100");
  }
};



const isValidVoterId = (value) => /^[A-Za-z0-9]*$/.test(value);



  // Chatbot states
const [chatStep, setChatStep] = useState(0);
const [chatMessages, setChatMessages] = useState([
  { from: "bot", text: "Hi! I can help you find your voter details. What's your full name?" }
]);
const [chatInput, setChatInput] = useState("");
const [chatAnswers, setChatAnswers] = useState({
  full_name: "",
  gender: "",
  age: "",
  area: "",
  society: ""
});

const showInvalidAlert = () => {
  alert("❌ Data not found or invalid data");
};


//auto scrolling chatbot
const chatEndRef = useRef(null);

useEffect(() => {
  chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
}, [chatMessages]);


  // Handle input change
 const handleChange = (e) => {
  const { name, value } = e.target;

  // NAME / FATHER / AREA / SOCIETY → TEXT ONLY
  if (
    ["full_name", "father_name", "area", "society"].includes(name)
  ) {
    if (!isTextOnly(value)) {
      alert("❌ Only letters are allowed");
      return;
    }
  }

  // GENDER → TEXT ONLY
  if (name === "gender") {
    if (!isTextOnly(value)) {
      alert("❌ Gender must contain only letters");
      return;
    }
  }

  // AGE → 18 TO 100
 // AGE → allow only numbers while typing
if (name === "age") {
  if (!/^\d*$/.test(value)) return;
}


  // VOTER ID → ALPHANUMERIC
  if (name === "voter_id") {
    if (!isValidVoterId(value)) {
      alert("❌ Invalid Voter ID format");
      return;
    }
  }

  // IF EVERYTHING IS OK → UPDATE STATE
  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));
};



  // Name-wise search
  const handleSearchByDetails = () => {
    const match = voters.find(
      (v) =>
        v.full_name.toLowerCase() === formData.full_name.toLowerCase() &&
        v.gender.toLowerCase() === formData.gender.toLowerCase() &&
        v.age === Number(formData.age) &&
        v.area.toLowerCase() === formData.area.toLowerCase() &&
        v.society.toLowerCase() === formData.society.toLowerCase()
    );

    if (match) {
      setResult(match);
    } else {
      alert("❌ Data not found");
      setResult(null);
    }
  };


  
  // ID-wise search
  const handleSearchById = () => {
    const match = voters.find(
      (v) => v.voter_id === formData.voter_id
    );

    if (match) {
      setResult(match);
    } else {
      alert("❌ Data not found");
      setResult(null);
    }
  };


  // Verify button
  const handleVerify = () => {
  // empty field check
  if (
    !formData.full_name ||
    !formData.father_name ||
    !formData.gender ||
    !formData.age ||
    !formData.area ||
    !formData.society
  ) {
    alert("❌ Please fill all fields");
    return;
  }

  // age validation
  if (formData.age < 18 || formData.age > 100) {
    alert("❌ Age must be between 18 and 100");
    return;
  }

  const match = voters.find(
    (v) =>
      v.full_name?.toLowerCase() === formData.full_name?.toLowerCase() &&
      v.father_name?.toLowerCase() === formData.father_name?.toLowerCase() &&
      v.gender?.toLowerCase() === formData.gender?.toLowerCase() &&
      v.age === Number(formData.age) &&
      v.area?.toLowerCase() === formData.area?.toLowerCase() &&
      v.society?.toLowerCase() === formData.society?.toLowerCase()
  );

  if (match) {
    setResult(match);
    setView("verified");
  } else {
    alert("❌ Data not found or incorrect info!");
    setResult(null);
  }
};


  const handleVerifyById = () => {
  const match = voters.find(
    (v) => v.voter_id.toString() === formData.voter_id.trim()
  );

  if (match) {
    setResult(match);
    setView("verified"); // open verified view
  } else {
    alert("❌ Voter ID not found!");
    setResult(null);
  }
};

  
const handleGetDirection = () => {
  if (!result) return;

  // Build location string (you can customize)
  const location = `${result.society}, ${result.area}, Pune, Maharashtra`;

  // Encode for URL
  const encodedLocation = encodeURIComponent(location);

  // Google Maps Direction URL
  const mapUrl = `https://www.google.com/maps/place/Housing+Society,+Triveni+Nagar,+Sahyog+Nagar,+Pimpri-Chinchwad,+Maharashtra+411062/@18.6699097,73.7836147,17z/data=!3m1!4b1!4m6!3m5!1s0x3bc2b77b2edeb8f7:0xfbfae5f62521d81!8m2!3d18.6699097!4d73.7836147!16s%2Fg%2F11n5dwzrbc?entry=ttu&g_ep=EgoyMDI2MDExMy4wIKXMDSoKLDEwMDc5MjA3MUgBUAM%3D`;

  // Open in new tab
  window.open(mapUrl, "_blank");
};




  const handleChatSend = () => {
  if (!chatInput.trim()) return;

  // TEMP variables declared here for use in setTimeout
  let botReply = "";
  const updated = { ...chatAnswers };

  // Step-wise input validation BEFORE adding message
  switch (chatStep) {
    case 0: // Full Name
    case 3: // Area
    case 4: // Society
      if (!isTextOnly(chatInput)) {
        alert("❌ Invalid input. Only letters allowed");
        return;
      }
      break;

    case 1: // Gender
      if (!isValidGender(chatInput)) {
        alert("❌ Gender must be Male, Female, or Transgender");
        return;
      }
      break;

    case 2: // Age
      if (!isValidAge(chatInput)) {
        alert("❌ Invalid age. Age must be between 18 and 100");
        return;
      }
      break;

    default:
      break;
  }

  // Add user message to chat
  setChatMessages(prev => [...prev, { from: "user", text: chatInput }]);

  // BOT response after short delay
  setTimeout(() => {
    switch (chatStep) {
      case 0:
        updated.full_name = chatInput;
        botReply = "What is your gender?";
        setChatStep(1);
        break;

      case 1:
        updated.gender = chatInput;
        botReply = "What is your age?";
        setChatStep(2);
        break;

      case 2:
        updated.age = chatInput;
        botReply = "Which area do you live in?";
        setChatStep(3);
        break;

      case 3:
        updated.area = chatInput;
        botReply = "Which society do you belong to?";
        setChatStep(4);
        break;

      case 4:
        updated.society = chatInput;

        // Find voter match
        const match = voters.find(
          v =>
            v.full_name?.toLowerCase() === updated.full_name?.toLowerCase() &&
            v.gender?.toLowerCase() === updated.gender?.toLowerCase() &&
            v.age === Number(updated.age) &&
            v.area?.toLowerCase() === updated.area?.toLowerCase() &&
            v.society?.toLowerCase() === updated.society?.toLowerCase()
        );

        if (match) {
          setResult(match);
          setView("verified");
          botReply = "Voter verified successfully ✅";
        } else {
          alert("❌ Data not found or invalid data");
          botReply = "Invalid data ❌. Please try again.";

          setChatStep(0);
          setChatAnswers({
            full_name: "",
            gender: "",
            age: "",
            area: "",
            society: ""
          });
        }
        break;

      default:
        break;
    }

    // Update state
    setChatAnswers(updated);
    setChatMessages(prev => [...prev, { from: "bot", text: botReply }]);
  }, 400);

  // Clear input field
  setChatInput("");
};





  return (
    <div className="home-container" style={{ backgroundImage: `url(${bgImage})` }}>
      <div className="overlay-box">
        <h1>Welcome to PCMC Voter Intelligence Platform</h1>

        {/* MAIN ACTION BUTTONS */}
        {view === "" && (
  <div className="home-box-grid">
    
    <div className="home-box" onClick={() => setView("chatbot")}>
      <div className="box-icon">🤖</div>
      <h3>AI Chatbot</h3>
      <p>Smart voter assistance</p>
    </div>

    <div className="home-box" onClick={() => setView("voter")}>
      <div className="box-icon">🔍</div>
      <h3>Voter Search</h3>
      <p>Search by name or ID</p>
    </div>

    <div className="home-box" onClick={() => setView("candidate")}>
      <div className="box-icon">🧑‍💼</div>
      <h3>Candidate Info</h3>
      <p>Ward-wise candidates</p>
    </div>

  </div>
)}




        {/* VOTER SEARCH OPTIONS */}
        {view === "voter" && (
  <div className="card-container">  {/* add this wrapper */}
    <button
      onClick={() => {
        setView("name");
        setResult(null);
      }}
    >
      🔤 Name Wise Search
    </button>

    <button
      onClick={() => {
        setView("id");
        setResult(null);
      }}
    >
      🆔 ID Wise Search
    </button>

    <button
      className="back-home-btn"
      onClick={() => {
        setView("");      // go back to home
        setResult(null);
      }}
    >
      ← Back
    </button>
  </div>
)}



       {/* CHATBOT VIEW */}
{view === "chatbot" && (
  <>
    <div className="chat-container">
      <div className="chat-history">
  {chatMessages.map((m, i) => (
    <div key={i} className={`chat-msg ${m.from}`}>
      {m.text}
    </div>
  ))}
  <div ref={chatEndRef}></div>  {/* must be AFTER messages */}
</div>


      <div className="chat-input-box">
        <input
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          placeholder="Type a message..."
          onKeyDown={(e) => e.key === "Enter" && handleChatSend()}
        />
        <button onClick={handleChatSend}>Send</button>
      </div>
    </div>

   
    <button
      className="chat-cancel-btn"
      onClick={() => {
        setView("");
        setChatStep(0);
        setChatMessages([
          { from: "bot", text: "Hi! I can help you find your voter details. What's your full name?" }
        ]);
        setChatAnswers({
          full_name: "",
          gender: "",
          age: "",
          area: "",
          society: ""
        });
      }}
    >
      Cancel
    </button>
  </>
)}

  
        {/* NAME WISE FORM */}
        {view === "name" && (
          <div className="form-box">
            <input name="full_name" placeholder="Full Name" onChange={handleChange} />
            <input name="father_name" placeholder="Father Name" onChange={handleChange} />
           <select
  name="gender"
  value={formData.gender || ""}
  onChange={handleChange}
  className="form-input gender-dropdown"
>
  <option value="" disabled>Select Gender</option>
  <option value="male">Male</option>
  <option value="female">Female</option>
  <option value="transgender">Transgender</option>
</select>





            <input
  name="age"
  placeholder="Age"
  onChange={handleChange}
  onBlur={handleAgeBlur}
/>


            <input name="area" placeholder="Area" onChange={handleChange} />
            <input name="society" placeholder="Society" onChange={handleChange} />

            <div className="btn-group-top">
              <button onClick={handleVerify}>Verify</button>
            </div>

            <div className="btn-group-bottom">
              <button onClick={() => setView("voter")}>Back</button>
              <button onClick={() => { setView(""); setResult(null); }}>Cancel</button>
            </div>
          </div>
        )}

        {/* ID WISE FORM */}
        {view === "id" && (
          <div className="form-box">
            <input name="full_name" placeholder="Full Name" onChange={handleChange} />
            <select
  name="gender"
  value={formData.gender || ""}
  onChange={handleChange}
  className="form-input gender-dropdown"
>
  <option value="" disabled>Select Gender</option>
  <option value="male">Male</option>
  <option value="female">Female</option>
  <option value="transgender">Transgender</option>
</select>


            <input
  name="age"
  placeholder="Age"
  onChange={handleChange}
  onBlur={handleAgeBlur}
/>
            <input name="voter_id" placeholder="Voter ID" onChange={handleChange} />

            <div className="btn-group-top">
              <button onClick={handleVerifyById}>Verify</button>
            </div>

            <div className="btn-group-bottom">
              <button onClick={() => setView("voter")}>Back</button>
              <button onClick={() => { setView(""); setResult(null); }}>Cancel</button>
            </div>
          </div>
        )}

        {/* VERIFIED VIEW FORM */}
        {view === "verified" && result && (
          <div className="verified-wrapper">
          <div className="verified-box">
            <h3>✅ Verified Voter Details</h3>
            <div className="result-item"><b>Voter ID:</b> {result.voter_id}</div>
            <div className="result-item"><b>Name:</b> {result.full_name}</div>
            <div className="result-item"><b>Father Name:</b> {result.father_name}</div>
            <div className="result-item"><b>Gender:</b> {result.gender}</div>
            <div className="result-item"><b>Age:</b> {result.age}</div>
            <div className="result-item"><b>Area:</b> {result.area}</div>
            <div className="result-item"><b>Society:</b> {result.society}</div>
            <div className="result-item"><b>Ward No:</b> {result.ward_no}</div>
            <div className="result-item"><b>Booth No:</b> {result.booth_no}</div>
            <div className="result-item"><b>Confidence Score:</b> {result.confidence_score}</div>

            <div className="btn-group-top">
             
              <button onClick={handleGetDirection}>
  📍 Get Direction
</button>

              <button onClick={() => { setView(""); setResult(null); }}>Cancel</button>
            </div>
             </div>
          </div>
        )}
        
{/* CANDIDATE INFO PAGE */}
{view === "candidate" && (
  <CandidateInfo
    setView={setView}
    defaultWard={result ? result.ward_no : "All"}
  />
)}

      </div>
    </div>
  );
}

export default Home;
