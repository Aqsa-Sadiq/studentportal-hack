import { useState } from "react";
import { setDoc, doc } from "firebase/firestore";
import { auth, db } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function BioData() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [fatherName, setFatherName] = useState("");
  const [cnic, setCnic] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");

  const saveData = async () => {
    if (!auth.currentUser) return alert("User not logged in");

    if (!name || !fatherName || !cnic || !phone || !dob || !gender) {
      alert("Please fill all fields");
      return;
    }

    if (!/^\d{13}$/.test(cnic)) {
      alert("CNIC must be 13 digits");
      return;
    }

    if (!/^\d{10,15}$/.test(phone)) {
      alert("Phone number must be 10-15 digits");
      return;
    }

    try {
      await setDoc(doc(db, "students", auth.currentUser.uid), {
        name,
        fatherName,
        cnic,
        phone,
        dob,
        gender,
      });
      navigate("/course");
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  return (
    <div className="page-container">
      <div className="card">
        <h2>Bio Data</h2>

        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input placeholder="Father Name" value={fatherName} onChange={(e) => setFatherName(e.target.value)} />
        <input placeholder="CNIC (13 digits)" value={cnic} onChange={(e) => setCnic(e.target.value)} />
        <input placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} />

        <select value={gender} onChange={(e) => setGender(e.target.value)} style={{ marginBottom: "20px" }}>
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <button onClick={saveData}>Next</button>
      </div>
    </div>
  );
}
