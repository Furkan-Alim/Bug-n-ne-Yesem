import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center text-sm font-semibold text-slate-600">
        Yükleniyor…
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/giris" replace />;
  }

  return <>{children}</>;
}
