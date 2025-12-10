import AuthForm from "../components/authForm.jsx";

export default function LoginPage({ onLogin, mode }) {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <AuthForm onLogin={onLogin} mode={mode} />
    </div>
  );
}
