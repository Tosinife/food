export default function Header({ user, onLogout, onNavigate, darkMode, setDarkMode }) {
 

  return (
    <header className="bg-orange-600 text-white p-4 flex justify-between items-center shadow-md">
      <h1 className="text-2xl font-bold cursor-pointer" onClick={() => onNavigate("landing")}>
        FoodMix
      </h1>

      <div className="flex items-center gap-4">
        {user ? (
          <>
            <span className="font-medium">Hi, {user.name}</span>
            <button
              onClick={onLogout}
              className="bg-white text-orange-600 px-4 py-1 rounded shadow hover:bg-gray-200 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <button
            onClick={() => onNavigate("login")}
            className="bg-white text-orange-600 px-4 py-1 rounded shadow hover:bg-gray-200 transition"
          >
            Login
          </button>
        )}
      </div>
    </header>
  );
}
