import { type FormEvent, useEffect, useState } from "react";

import { useLocation, useNavigate } from "react-router-dom";

import { AppShell } from "../components/Layout";

import { useAuth } from "../context/AuthContext";



type LocationState = { from?: string; randomAfterLogin?: boolean };

type Mode = "signIn" | "signUp" | "forgot";



export function LoginPage() {

  const { user, signIn, signUp, resetPassword } = useAuth();

  const nav = useNavigate();

  const location = useLocation();

  const state = location.state as LocationState | null;

  const rawFrom = state?.from;

  const randomAfterLogin = state?.randomAfterLogin === true;

  const from = rawFrom && rawFrom.startsWith("/") ? rawFrom : "/";



  const [mode, setMode] = useState<Mode>("signIn");

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  const [info, setInfo] = useState("");

  const [busy, setBusy] = useState(false);



  useEffect(() => {

    if (!user) return;

    if (randomAfterLogin && from === "/sonuc") {

      nav("/sonuc", { replace: true, state: { random: true } });

    } else {

      nav(from, { replace: true });

    }

  }, [user, from, randomAfterLogin, nav]);



  const submit = async (e: FormEvent) => {

    e.preventDefault();

    setError("");

    setInfo("");

    if (!email.trim()) {

      setError("E-posta gerekli.");

      return;

    }

    if (mode === "forgot") {

      setBusy(true);

      const err = await resetPassword(email.trim());

      setBusy(false);

      if (err) setError(err);

      else setInfo("Sıfırlama linki e-postana gönderildi. Gelen kutunu kontrol et.");

      return;

    }

    if (!password.trim()) {

      setError("Şifre gerekli.");

      return;

    }

    if (mode === "signUp" && !name.trim()) {

      setError("Kayıt için adın da gerekli.");

      return;

    }

    if (password.length < 6) {

      setError("Şifre en az 6 karakter olmalı.");

      return;

    }



    setBusy(true);

    const err =

      mode === "signUp"

        ? await signUp(name.trim(), email.trim(), password)

        : await signIn(email.trim(), password);

    setBusy(false);



    if (err) setError(err);

  };



  const title =

    mode === "signUp" ? "Kayıt ol" : mode === "forgot" ? "Şifremi unuttum" : "Giriş yap";



  return (

    <AppShell>

      <div className="flex min-h-[70vh] items-center justify-center bg-gradient-to-b from-cream to-cream2 px-4 py-12">

        <div className="w-full max-w-md rounded-[1.75rem] bg-white p-8 shadow-xl ring-1 ring-orange-100">

          <p className="text-center text-xs font-bold uppercase tracking-wide text-accent">

            Hesap

          </p>

          <h1 className="mt-2 text-center text-2xl font-extrabold text-slate-900">{title}</h1>

          <p className="mt-2 text-center text-sm text-slate-600">

            {mode === "forgot"

              ? "Kayıtlı e-postana sıfırlama bağlantısı gönderilir."

              : "Bilgilerin Supabase üzerinde güvenli şekilde saklanır."}

          </p>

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

            {mode === "signUp" ? (

              <div>

                <label htmlFor="nm" className="block text-sm font-semibold text-slate-700">

                  Adın <span className="text-accent">*</span>

                </label>

                <input

                  id="nm"

                  value={name}

                  onChange={(e) => setName(e.target.value)}

                  autoComplete="name"

                  required

                  placeholder="Örn. Furkan"

                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 outline-none ring-accent/30 transition focus:border-accent focus:ring-2"

                />

              </div>

            ) : null}

            <div>

              <label htmlFor="em" className="block text-sm font-semibold text-slate-700">

                E-posta <span className="text-accent">*</span>

              </label>

              <input

                id="em"

                type="email"

                value={email}

                onChange={(e) => setEmail(e.target.value)}

                autoComplete="email"

                required

                placeholder="ornek@mail.com"

                className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 outline-none ring-accent/30 transition focus:border-accent focus:ring-2"

              />

            </div>

            {mode !== "forgot" ? (

              <div>

                <label htmlFor="pw" className="block text-sm font-semibold text-slate-700">

                  Şifre <span className="text-accent">*</span>

                </label>

                <input

                  id="pw"

                  type="password"

                  value={password}

                  onChange={(e) => setPassword(e.target.value)}

                  autoComplete={mode === "signIn" ? "current-password" : "new-password"}

                  required

                  minLength={6}

                  placeholder="En az 6 karakter"

                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 outline-none ring-accent/30 transition focus:border-accent focus:ring-2"

                />

              </div>

            ) : null}

            <button

              type="submit"

              disabled={busy}

              className="w-full rounded-2xl bg-accent py-3.5 text-base font-bold text-white shadow-md transition hover:bg-orange-600 disabled:opacity-60"

            >

              {busy

                ? "Bekle..."

                : mode === "forgot"

                  ? "Sıfırlama linki gönder"

                  : mode === "signIn"

                    ? "Giriş yap"

                    : "Kayıt ol ve devam et"}

            </button>

          </form>

          <div className="mt-6 space-y-2 text-center text-sm text-slate-500">

            {mode === "signIn" ? (

              <>

                <p>

                  Hesabın yok mu?{" "}

                  <button

                    type="button"

                    onClick={() => {

                      setMode("signUp");

                      setError("");

                      setInfo("");

                    }}

                    className="font-bold text-accent hover:underline"

                  >

                    Kayıt ol

                  </button>

                </p>

                <p>

                  <button

                    type="button"

                    onClick={() => {

                      setMode("forgot");

                      setError("");

                      setInfo("");

                    }}

                    className="font-bold text-accent hover:underline"

                  >

                    Şifremi unuttum

                  </button>

                </p>

              </>

            ) : mode === "signUp" ? (

              <p>

                Zaten hesabın var mı?{" "}

                <button

                  type="button"

                  onClick={() => {

                    setMode("signIn");

                    setError("");

                    setInfo("");

                  }}

                  className="font-bold text-accent hover:underline"

                >

                  Giriş yap

                </button>

              </p>

            ) : (

              <p>

                <button

                  type="button"

                  onClick={() => {

                    setMode("signIn");

                    setError("");

                    setInfo("");

                  }}

                  className="font-bold text-accent hover:underline"

                >

                  Giriş sayfasına dön

                </button>

              </p>

            )}

          </div>

        </div>

      </div>

    </AppShell>

  );

}


