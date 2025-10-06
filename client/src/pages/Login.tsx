import AuthForm from "@/components/AuthForm";

export default function Login() {
  const handleLogin = (username: string, password: string) => {
    console.log("Login:", username, password);
  };

  const handleRegister = (username: string, password: string) => {
    console.log("Register:", username, password);
  };

  return <AuthForm onLogin={handleLogin} onRegister={handleRegister} />;
}
