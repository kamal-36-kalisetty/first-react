import { Member } from "./components/member/Member.js";
import AboutUS from "./components/aboutus/About.js";
import "./App.css";

//jsx javascript xml
function App() {
  const people = [
    { name: "Kamal", City: "Guntur" },
    { name: "Charan", City: "Hyderabad" },
    { name: "Maruthi", City: "Vijayawada" },
    { name: "Varun", City: "Visakhapatnam" },
    { name: "Ravi", City: "Nellore" },
    { name: "Suresh", City: "Tirupati" },
    { name: "Mahesh", City: "Kurnool" },
    { name: "Naresh", City: "Anantapur" },
    { name: "Prasad", City: "Rajahmundry" },
    { name: "Kiran", City: "Eluru" },
    { name: "Srinivas", City: "Kadapa" },
    { name: "Vamsi", City: "Ongole" },
    { name: "Ramesh", City: "Tenali" },
    { name: "Lokesh", City: "Machilipatnam" },
    { name: "Harsha", City: "Srikakulam" },
    { name: "Nikhil", City: "Vizianagaram" },
    { name: "Arjun", City: "Chittoor" },
    { name: "Sunil", City: "Bhimavaram" },
    { name: "Ajay", City: "Palnadu" },
    { name: "Pavan", City: "Mangalagiri" },
    { name: "Rohit", City: "Tadepalligudem" },
    { name: "Sai", City: "Amaravati" },
    { name: "Vishnu", City: "Nandyal" },
    { name: "Deepak", City: "Proddatur" },
    { name: "Karthik", City: "Gajuwaka" },
    { name: "Manoj", City: "Yemmiganur" },
    { name: "Sandeep", City: "Markapur" },
    { name: "Rahul", City: "Puttur" },
    { name: "Teja", City: "Narasaraopet" },
    { name: "Abhishek", City: "Kakinada" },
  ];

  console.log(people);

  return (
    <div>
      {/* <h1 style="background-color: rgba(80, 232, 113, 0.736);">First Batch is Best Batch</h1> */}
      <h1
        style={{
          backgroundColor: " rgba(46, 205, 81, 0.89)",
          textAlign: "center",
          padding: "10px",
          borderRadius: "10px",
          color: "white",
        }}
      >
        First Batch is Best Batch
      </h1>
      <AboutUS />
      <div className="members-container">
        {people.map(function (member) {
          return <Member name={member.name} city={member.City} />;
        })}

        {/* <Member name="Char an" city="Hyderabad" />
        <Member name="Maruthi" city="Guntur" />
        <Member name="varun" city="Vishakapatnam" /> */}
      </div>
    </div>
  );
}

export default App;
