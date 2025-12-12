import { useEffect, useState, useContext } from "react";
import { AuthContext } from "./context/authContext.jsx";
import ConfirmModal from "./components/ConfirmModal.jsx";
import SplashScreen from "./components/splashScreen.jsx";
import Header from "./components/header.jsx";
import Footer from "./components/footer.jsx";
import LandingPage from "./pages/landingpage.jsx";
import AuthForm from "./components/authForm.jsx";
import Dashboard from "./pages/dashboard.jsx";
import IngredientSelectPage from "./pages/ingredientSelectPage.jsx";
import RecipesPage from "./pages/recipesPage.jsx";
import RecipeResultsPage from "./pages/recipeResultsPage.jsx"; 
import ScannerPage from "./pages/scannerPage.jsx";

export default function App() {
  const { user, setUser, login, logout } = useContext(AuthContext);
  const [loadingSplash, setLoadingSplash] = useState(true);
  const [currentPage, setCurrentPage] = useState("landing");
  const [darkMode, setDarkMode] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  
  // NEW: State to hold recipe results
  const [recipeResults, setRecipeResults] = useState([]);
  const [searchedIngredients, setSearchedIngredients] = useState([]);

  useEffect(() => {
    setTimeout(() => setLoadingSplash(false), 2000);
  }, []);

  if (loadingSplash) return <SplashScreen />;

  const handleLogin = (userData) => {
    setUser(userData); 
    setCurrentPage("dashboard");
  };

  const handleBackFromAuth = () => setCurrentPage("landing");

  const handleLogoutClick = () => setShowLogoutModal(true);
  const handleConfirmLogout = () => {
    logout();
    setShowLogoutModal(false);
    setCurrentPage("landing");
  };
  const handleCancelLogout = () => setShowLogoutModal(false);

  // NEW: Handler for showing recipe results
  const handleShowResults = (recipes, ingredients) => {
    setRecipeResults(recipes);
    setSearchedIngredients(ingredients);
    setCurrentPage("results");
  };

  return (
    <div className={`${darkMode ? "dark" : ""} bg-[#FAF8F3] dark:bg-gray-900 min-h-screen`}>
      <Header
        user={user}
        onLogout={handleLogoutClick}
        onNavigate={(page) => {
          if (page === "login") {
            setAuthMode("login");
            setCurrentPage("login");
          } else {
            setCurrentPage(page);
          }
        }}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {!user ? (
        <>
          {currentPage === "landing" && (
            <LandingPage
              onStart={() => { setCurrentPage("signup"); setAuthMode("signup"); }}
              onLogin={() => { setCurrentPage("login"); setAuthMode("login"); }}
            />
          )}
          {(currentPage === "signup" || currentPage === "login") && (
            <AuthForm
              mode={authMode}
              onLogin={handleLogin}
              onBack={handleBackFromAuth}
              onSwitchMode={(mode) => {
                setAuthMode(mode);
                setCurrentPage(mode);
              }}
            />
          )}
        </>
      ) : (
        <main>
          {currentPage === "dashboard" && (
            <Dashboard user={user} onNavigate={setCurrentPage} />
          )}
          {currentPage === "ingredients" && (
            <IngredientSelectPage 
              onBack={() => setCurrentPage("dashboard")}
              onShowResults={handleShowResults} // NEW
            />
          )}
          {currentPage === "results" && (
            <RecipeResultsPage 
              recipes={recipeResults}
              ingredients={searchedIngredients}
              onBack={() => setCurrentPage("ingredients")} // NEW
            />
          )}
          {currentPage === "recipes" && (
            <RecipesPage onBack={() => setCurrentPage("dashboard")} />
          )}
          {currentPage === "scanner" && (
            <ScannerPage onBack={() => setCurrentPage("dashboard")} />
          )}
          {currentPage === "landing" && (
            <LandingPage onStart={() => setCurrentPage("dashboard")} />
          )}
        </main>
      )}

      <Footer />

      {showLogoutModal && (
        <ConfirmModal
          message="Are you sure you want to logout?"
          onConfirm={handleConfirmLogout}
          onCancel={handleCancelLogout}
        />
      )}
    </div>
  );
}