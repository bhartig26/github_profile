import { useState } from "react";
import SearchBar from "./Components/SearchBar";
import ProfileCard from "./Components/ProfileCard";
import { fetchGitHubUser } from "./services/githubApi";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  const handleSearch = async (username) => {
    if (!username) return;

    setLoading(true);
    setError("");
    setSearched(true);

    try {
      const data = await fetchGitHubUser(username);
      setUser(data);
    } catch (err) {
      setError("User not found");
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>GitHub Profile Finder</h1>

      <SearchBar onSearch={handleSearch} />

      {loading && <p>Loading profile...</p>}

      {!searched && <p>Enter a GitHub username to search</p>}

      {error && <p className="error">{error}</p>}

      {user && <ProfileCard user={user} />}
    </div>
  );
}

export default App;
