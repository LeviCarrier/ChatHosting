import AuthForm from "../AuthForm";

export default function AuthFormExample() {
  return (
    <AuthForm
      onLogin={(user, pass) => console.log("Login:", user, pass)}
      onRegister={(user, pass) => console.log("Register:", user, pass)}
    />
  );
}
