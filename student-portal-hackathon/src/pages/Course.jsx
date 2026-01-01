import { useState } from "react";
import { updateDoc, doc } from "firebase/firestore";
import { auth, db } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function Course() {
  const navigate = useNavigate();
  const [course, setCourse] = useState("");
  const [duration, setDuration] = useState("");
  const [fees, setFees] = useState("");

  const saveCourse = async () => {
    if (!auth.currentUser) return alert("User not logged in");

    if (!course || !duration || !fees) {
      alert("Please fill all fields");
      return;
    }

    try {
      await updateDoc(doc(db, "students", auth.currentUser.uid), {
        course,
        duration,
        fees,
      });
      navigate("/idcard");
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  return (
    <div className="page-container">
      <div className="card">
        <h2>Course Details</h2>

        <input placeholder="Course Name" value={course} onChange={(e) => setCourse(e.target.value)} />
        <input placeholder="Duration" value={duration} onChange={(e) => setDuration(e.target.value)} />
        <input placeholder="Fees" value={fees} onChange={(e) => setFees(e.target.value)} />

        <button onClick={saveCourse}>Generate ID</button>
      </div>
    </div>
  );
}
