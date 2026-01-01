import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

export default function IDCard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!auth.currentUser) return;
    const fetchData = async () => {
      const snap = await getDoc(doc(db, "students", auth.currentUser.uid));
      setData(snap.data());
    };
    fetchData();
  }, []);

  return (
    <div className="page-container">
      <div className="id-card">
        <h3>Student ID Card</h3>
        <p>Name: {data?.name}</p>
        <p>Father Name: {data?.fatherName}</p>
        <p>CNIC: {data?.cnic}</p>
        <p>Phone: {data?.phone}</p>
        <p>DOB: {data?.dob}</p>
        <p>Gender: {data?.gender}</p>
        <p>Course: {data?.course}</p>
        <p>Duration: {data?.duration}</p>
        <p>Fees: {data?.fees}</p>
        <button onClick={() => window.print()}>Print</button>
      </div>
    </div>
  );
}
