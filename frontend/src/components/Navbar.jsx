import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span className="navbar-mark">Planly</span>
        <span className="navbar-title">Task Manager</span>
      </div>
      <div className="navbar-user">
        {user && (
          <>
            <span className="navbar-username">{user.username}</span>
            <button className="btn btn-ghost" onClick={logout}>
              Sign out
            </button>
          </>
        )}
      </div>
    </header>
  );
}
