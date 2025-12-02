import "../../styles/login.css";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="login-body">{children}</div>;
}
