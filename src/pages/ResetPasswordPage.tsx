import { type FormEvent, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AppShell } from "../components/Layout";
import { supabase } from "../lib/supabase";

export function ResetPasswordPage() {
  const nav = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) setReady(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY" || session) setReady(true);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");
    if (password.length < 6) {
      setError("Şifre en az 6 karakter olmalı.");
      return;
    }
    if (password !== confirm) {
      setError("Şifreler eşleşmiyor.");
      return;
    }
    setBusy(true);
    const { error: err } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (err) {
      setError(err.message);
      return;
    }
    setInfo("Şifren güncellendi. Giriş sayfasına yönlendiriliyorsun.");
    setTimeout(() => nav("/giris", { replace: true }), 1500);
  };

  return (
    <AppShell>
      <div className="flex min-h-[70vh] items-center justify-center bg-gradient-to-b from-cream to-cream2 px-4 py-12">
        <div className="w-full max-w-md rounded-[1.75rem] bg-white p-8 shadow-xl ring-1 ring-orange-100">
          <h1 className="text-center text-2xl font-extrabold text-slate-900">Yeni şifre belirle</h1>
          <p className="mt-2 text-center text-sm text-slate-600">
            E-postadaki bağlantıyla geldin. Yeni şifreni gir.
          </p>
          {!ready ? (
            <p className="mt-6 text-center text-sm text-amber-800">
              Bağlantı doğrulanıyor… Sayfa açılmazsa e-postadaki linki tekrar dene veya yeni link
              iste.
            </p>
          ) : null}
          {error ? (
            <p className="mt-4 rounded-xl bg-rose-50 px-3 py-2 text-center text-sm font-medium text-rose-800">
              {error}
            </p>
          ) : null}
          {info ? (
            <p className="mt-4 rounded-xl bg-emerald-50 px-3 py-2 text-center text-sm font-medium text-emerald-800">
              {info}
            </p>
          ) : null}
          <form onSubmit={submit} className="mt-8 space-y-4">
            <div>
              <label htmlFor="pw1" className="block text-sm font-semibold text-slate-700">
                Yeni şifre
              </label>
              <input
                id="pw1"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
                required
                disabled={!ready}
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 disabled:opacity-50"
              />
            </div>
            <div>
              <label htmlFor="pw2" className="block text-sm font-semibold text-slate-700">
                Yeni şifre (tekrar)
              </label>
              <input
                id="pw2"
                type="password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                minLength={6}
                required
                disabled={!ready}
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 disabled:opacity-50"
              />
            </div>
            <button
              type="submit"
              disabled={busy || !ready}
              className="w-full rounded-2xl bg-accent py-3.5 font-bold text-white disabled:opacity-60"
            >
              {busy ? "Kaydediliyor…" : "Şifreyi güncelle"}
            </button>
          </form>
          <p className="mt-6 text-center text-sm">
            <Link to="/giris" className="font-bold text-accent hover:underline">
              Giriş sayfasına dön
            </Link>
          </p>
        </div>
      </div>
    </AppShell>
  );
}
