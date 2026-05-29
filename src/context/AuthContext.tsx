import {

  createContext,

  useCallback,

  useContext,

  useEffect,

  useMemo,

  useState,

  type ReactNode,

} from "react";

import type { Session } from "@supabase/supabase-js";

import { ensureProfile, getProfileName } from "../lib/profiles";

import { supabase } from "../lib/supabase";



export interface AuthUser {

  id: string;

  name: string;

  email: string;

}



function nameFromMeta(session: Session): string {

  const meta = session.user.user_metadata as { name?: string };

  if (typeof meta.name === "string" && meta.name.trim()) return meta.name.trim();

  return session.user.email?.split("@")[0] ?? "Kullanıcı";

}



async function userFromSession(session: Session): Promise<AuthUser> {

  const u = session.user;

  const fallback = nameFromMeta(session);

  try {

    await ensureProfile(u.id, fallback);

    const profileName = await getProfileName(u.id);

    return {

      id: u.id,

      name: profileName ?? fallback,

      email: u.email ?? "",

    };

  } catch {

    return { id: u.id, name: fallback, email: u.email ?? "" };

  }

}



function authErrorMessage(message: string): string {

  const m = message.toLowerCase();

  if (m.includes("invalid login credentials")) {

    return "E-posta veya şifre hatalı.";

  }

  if (m.includes("user already registered")) {

    return "Bu e-posta zaten kayıtlı. Giriş yapmayı dene.";

  }

  if (m.includes("password") && m.includes("6")) {

    return "Şifre en az 6 karakter olmalı.";

  }

  if (m.includes("email") && m.includes("invalid")) {

    return "Geçerli bir e-posta adresi gir.";

  }

  return message;

}



interface AuthCtx {

  user: AuthUser | null;

  loading: boolean;

  signIn: (email: string, password: string) => Promise<string | null>;

  signUp: (name: string, email: string, password: string) => Promise<string | null>;

  resetPassword: (email: string) => Promise<string | null>;

  logout: () => Promise<void>;

}



const Ctx = createContext<AuthCtx | null>(null);



export function AuthProvider({ children }: { children: ReactNode }) {

  const [user, setUser] = useState<AuthUser | null>(null);

  const [loading, setLoading] = useState(true);



  const applySession = useCallback(async (session: Session | null) => {

    if (!session) {

      setUser(null);

      setLoading(false);

      return;

    }

    setUser(await userFromSession(session));

    setLoading(false);

  }, []);



  useEffect(() => {

    supabase.auth.getSession().then(({ data }) => {

      void applySession(data.session);

    });



    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {

      void applySession(session);

    });



    return () => sub.subscription.unsubscribe();

  }, [applySession]);



  const signIn = useCallback(async (email: string, password: string) => {

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    return error ? authErrorMessage(error.message) : null;

  }, []);



  const signUp = useCallback(async (name: string, email: string, password: string) => {

    const trimmed = name.trim();

    const { data, error } = await supabase.auth.signUp({

      email,

      password,

      options: { data: { name: trimmed } },

    });

    if (error) return authErrorMessage(error.message);

    if (data.user) {

      try {

        await ensureProfile(data.user.id, trimmed);

      } catch {

        /* profil sonra oluşur */

      }

    }

    return null;

  }, []);



  const resetPassword = useCallback(async (email: string) => {

    const { error } = await supabase.auth.resetPasswordForEmail(email, {

      redirectTo: `${window.location.origin}/sifre-yenile`,

    });

    return error ? authErrorMessage(error.message) : null;

  }, []);



  const logout = useCallback(async () => {

    await supabase.auth.signOut();

    setUser(null);

  }, []);



  const v = useMemo(

    () => ({ user, loading, signIn, signUp, resetPassword, logout }),

    [user, loading, signIn, signUp, resetPassword, logout],

  );



  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;

}



export function useAuth(): AuthCtx {

  const x = useContext(Ctx);

  if (!x) throw new Error("useAuth outside provider");

  return x;

}


