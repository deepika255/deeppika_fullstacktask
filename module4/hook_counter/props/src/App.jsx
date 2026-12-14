import StudentCard from "./components/studentcard";

function App() {
  return (
    <div>
      <h1>Student Profile</h1>

      <StudentCard
        name="Abinaya"
        rollNo="101"
        course="Computer Science"
        college="prathyusha engineering college
      />

      <StudentCard
        name="Ananya"
        rollNo="102"
        course="Information Technology"
        college="prathyusha engineering college"
      />
    </div>
  );
}

export default App;