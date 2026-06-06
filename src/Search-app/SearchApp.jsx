import { useState, useEffect } from "react";

import SearchBar from "./components/SearchBar";
import UserCard from "./components/UserCard";
import Loader from "./components/Loader";

import useDebounce from "./hooks/useDebounce";

function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  const [page, setPage] = useState(0);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const debouncedSearch = useDebounce(search, 500);

  const LIMIT = 10;

  async function fetchUsers() {
    try {
      setLoading(true);
      setError("");

      const skip = page * LIMIT;

      let url = `https://dummyjson.com/users?limit=${LIMIT}&skip=${skip}`;

      if (debouncedSearch) {
        url = `https://dummyjson.com/users/search?q=${debouncedSearch}`;
      }

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(
          "Failed to fetch users"
        );
      }

      const data = await response.json();

      if (debouncedSearch) {
        setUsers(data.users);
      } else {
        setUsers((prev) => [
          ...prev,
          ...data.users
        ]);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (debouncedSearch) {
      setUsers([]);
      setPage(0);
    }

    fetchUsers();
  }, [debouncedSearch, page]);

  useEffect(() => {
    function handleScroll() {
      if ( window.innerHeight + document.documentElement.scrollTop >= document.documentElement.offsetHeight - 100) {
        if (!loading && !debouncedSearch) {
          setPage((prev) => prev + 1);
        }
      }
    }

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, [loading, debouncedSearch]);

  return (
    <div
      style={{
        margin: "auto"
      }}
    >
      <h3>User Search App</h3>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      {error && (
        <h3 style={{ color: "red" }}>
          {error}
        </h3>
      )}

      {users.map((user) => (
        <UserCard
          key={user.id}
          user={user}
        />
      ))}

      {loading && <Loader />}
    </div>
  );
}

export default App;