import ProfileCard from "./ProfileCard";

function App() {
  return (
    <div style={{ display: "flex" }}>
      <ProfileCard 
        avatar="https://i.pravatar.cc/100?img=1"
        name="Thảo Tâm"
        description="Sinh viên CNTT"
      />
      <ProfileCard 
        avatar="https://i.pravatar.cc/100?img=2"
        name="React"
        description="Thư viện JS mạnh mẽ"
      />
    </div>
  );
}

export default App;
