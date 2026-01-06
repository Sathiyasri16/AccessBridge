import CrisisStoryPage from "./pages/CrisisStoryPage";

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#0f172a", // full-screen background
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "800px",
          margin: "0 auto",
          backgroundColor: "#020617",
          color: "#e5e7eb",
          borderRadius: "16px",
          padding: "2.5rem",
          boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
        }}
      >
        <h1 style={{ textAlign: "center", marginBottom: "0.25rem" }}>
          AccessBridge
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#94a3b8",
            marginBottom: "2rem",
          }}
        >
          From Crisis to Clarity
        </p>

        <CrisisStoryPage />
      </div>
    </div>
  );
}

export default App;
