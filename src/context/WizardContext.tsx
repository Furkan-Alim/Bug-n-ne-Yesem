import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { BudgetPref, CuisineId, DietPref, FlavorTag, Hunger, MealType, WizardAnswers } from "../types";
import { suggestMealByHour } from "../lib/mealSuggestion";

const TOTAL_STEPS = 7;

const defaultAnswers = (): WizardAnswers => ({
  meal: suggestMealByHour(),
  hunger: "medium",
  diet: "any",
  cuisines: [],
  calMin: 200,
  calMax: 800,
  flavors: [],
  budget: "any",
});

interface WizardCtx {
  step: number;
  totalSteps: number;
  answers: WizardAnswers;
  setMeal: (m: MealType) => void;
  setHunger: (h: Hunger) => void;
  setDiet: (d: DietPref) => void;
  toggleCuisine: (c: CuisineId) => void;
  setCalRange: (min: number, max: number) => void;
  toggleFlavor: (f: FlavorTag) => void;
  setBudget: (b: BudgetPref) => void;
  next: () => void;
  back: () => void;
  goToStep: (n: number) => void;
  reset: () => void;
  loadAnswers: (a: WizardAnswers) => void;
  progressPercent: number;
}

const Ctx = createContext<WizardCtx | null>(null);

export function WizardProvider({ children }: { children: ReactNode }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<WizardAnswers>(defaultAnswers);

  const setMeal = useCallback((meal: MealType) => {
    setAnswers((a) => ({ ...a, meal }));
  }, []);

  const setHunger = useCallback((hunger: Hunger) => {
    setAnswers((a) => ({ ...a, hunger }));
  }, []);

  const setDiet = useCallback((diet: DietPref) => {
    setAnswers((a) => ({ ...a, diet }));
  }, []);

  const toggleCuisine = useCallback((c: CuisineId) => {
    setAnswers((a) => {
      const has = a.cuisines.includes(c);
      return {
        ...a,
        cuisines: has ? a.cuisines.filter((x) => x !== c) : [...a.cuisines, c],
      };
    });
  }, []);

  const setCalRange = useCallback((calMin: number, calMax: number) => {
    setAnswers((a) => ({ ...a, calMin, calMax }));
  }, []);

  const toggleFlavor = useCallback((f: FlavorTag) => {
    setAnswers((a) => {
      const has = a.flavors.includes(f);
      return {
        ...a,
        flavors: has ? a.flavors.filter((x) => x !== f) : [...a.flavors, f],
      };
    });
  }, []);

  const setBudget = useCallback((budget: BudgetPref) => {
    setAnswers((a) => ({ ...a, budget }));
  }, []);

  const next = useCallback(() => {
    setStep((s) => Math.min(s + 1, TOTAL_STEPS - 1));
  }, []);

  const back = useCallback(() => {
    setStep((s) => Math.max(s - 1, 0));
  }, []);

  const goToStep = useCallback((n: number) => {
    setStep(Math.max(0, Math.min(n, TOTAL_STEPS - 1)));
  }, []);

  const reset = useCallback(() => {
    setStep(0);
    setAnswers(defaultAnswers());
  }, []);

  const loadAnswers = useCallback((a: WizardAnswers) => {
    setAnswers(a);
    setStep(0);
  }, []);

  const progressPercent = Math.round(((step + 1) / TOTAL_STEPS) * 100);

  const v = useMemo(
    () => ({
      step,
      totalSteps: TOTAL_STEPS,
      answers,
      setMeal,
      setHunger,
      setDiet,
      toggleCuisine,
      setCalRange,
      toggleFlavor,
      setBudget,
      next,
      back,
      goToStep,
      reset,
      loadAnswers,
      progressPercent,
    }),
    [
      step,
      answers,
      setMeal,
      setHunger,
      setDiet,
      toggleCuisine,
      setCalRange,
      toggleFlavor,
      setBudget,
      next,
      back,
      goToStep,
      reset,
      loadAnswers,
      progressPercent,
    ],
  );

  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
}

export function useWizard(): WizardCtx {
  const x = useContext(Ctx);
  if (!x) throw new Error("useWizard outside provider");
  return x;
}
