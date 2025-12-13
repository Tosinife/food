import { useState, useContext, useEffect } from "react";
import { AuthContext } from "./context/authContext.jsx";

import SplashScreen from "./components/splashScreen.jsx";
import Header from "./components/header.jsx";
import {Footer} from "./components/footer.jsx";
import {ConfirmModal} from "./components/ConfirmModal.jsx";

import {LandingPage} from "./pages/landingpage.jsx";
import {AuthForm} from "./components/authForm.jsx";
import Dashboard from "./pages/dashboard.jsx";
import IngredientSelectPage from "./pages/ingredientSelectPage.jsx";
import {RecipesPage} from "./pages/recipesPage.jsx";
import ScannerPage from "./pages/scannerPage.jsx";
import {RecipeResultsPage} from "./pages/recipeResultsPage.jsx";
import {SingleRecipePage} from "./pages/singleRecipePage.jsx";

export default function App() {
  const { user, logout } = useContext(AuthContext);

  const [loadingSplash, setLoadingSplash] = useState(true);
  const [currentPage, setCurrentPage] = useState("landing");
  const [authMode, setAuthMode] = useState("login");
  const [darkMode, setDarkMode] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const [foundRecipes, setFoundRecipes] = useState([]);
  const [chosenIngredients, setChosenIngredients] = useState([]);
  const [viewRecipe, setViewRecipe] = useState(null);

  useEffect(() => {
    setTimeout(() => setLoadingSplash(false), 1500);
  }, []);

  // When user logs out, redirect to landing
  useEffect(() => {
    if (!user && currentPage !== "landing" && currentPage !== "auth") {
      setCurrentPage("landing");
    }
  }, [user]);

  if (loadingSplash) return <SplashScreen />;

  const goToDashboard = () => setCurrentPage("dashboard");

  const startLogout = () => setShowLogoutModal(true);
  
  const confirmLogout = () => {
    logout();
    setShowLogoutModal(false);
    setCurrentPage("landing"); // Redirect to landing after logout
  };

  const handleShowMealResults = (recipes, ingredients) => {
    setFoundRecipes(recipes);
    setChosenIngredients(ingredients);
    setCurrentPage("results");
  };

  return (
    <div className="bg-[#0A0E27] min-h-screen">
      <Header
        user={user}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onLogout={startLogout}
        onNavigate={(page) => {
          if (page === "login") {
            setAuthMode("login");
            setCurrentPage("auth");
          } else if (page === "landing") {
            setCurrentPage("landing");
          } else if (user) {
            // Only allow navigation to protected pages if logged in
            setCurrentPage(page);
          }
        }}
      />

      {!user ? (
        <>
          {currentPage === "landing" && (
            <LandingPage
              onStart={() => {
                setAuthMode("signup");
                setCurrentPage("auth");
              }}
              onLogin={() => {
                setAuthMode("login");
                setCurrentPage("auth");
              }}
            />
          )}

          {currentPage === "auth" && (
            <AuthForm
              mode={authMode}
              onSuccess={goToDashboard}
              onBack={() => setCurrentPage("landing")}
              onSwitchMode={(m) => setAuthMode(m)}
            />
          )}
        </>
      ) : (
        <main>
          {currentPage === "landing" && (
            <LandingPage
              onStart={goToDashboard}
              onLogin={goToDashboard}
            />
          )}

          {currentPage === "dashboard" && (
            <Dashboard user={user} onNavigate={setCurrentPage} />
          )}

          {currentPage === "ingredients" && (
            <IngredientSelectPage
              onBack={() => setCurrentPage("dashboard")}
              onGenerateRecipes={handleShowMealResults}
            />
          )}

          {currentPage === "recipes" && (
            <RecipesPage onBack={() => setCurrentPage("dashboard")} />
          )}

          {currentPage === "scanner" && (
            <ScannerPage
              onBack={() => setCurrentPage("dashboard")}
              onGenerateRecipes={handleShowMealResults}
            />
          )}

          {currentPage === "results" && (
            <RecipeResultsPage
              recipes={foundRecipes}
              ingredients={chosenIngredients}
              onBack={() => setCurrentPage("ingredients")}
              onOpenRecipe={(recipe) => {
                setViewRecipe(recipe);
                setCurrentPage("single-recipe");
              }}
            />
          )}

          {currentPage === "single-recipe" && (
            <SingleRecipePage
              recipe={viewRecipe}
              onBack={() => setCurrentPage("results")}
            />
          )}
        </main>
      )}

      <Footer />

      {showLogoutModal && (
        <ConfirmModal
          message="Are you sure you want to logout?"
          onConfirm={confirmLogout}
          onCancel={() => setShowLogoutModal(false)}
        />
      )}
    </div>
  );
}