"use client";
import { useRef, useState } from "react";
import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  CreditCard,
  Plus,
  Sparkles,
  Tag,
} from "lucide-react";
import addExpenseRecord from "@/app/actions/addExpenseRecord";
import { suggestCategory } from "@/app/actions/suggestCategory";

const AddRecord = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [amount, setAmount] = useState("");
  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  const [alertType, setAlertType] = useState<"success" | "error" | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [isCategorizingAI, setIsCategorizingAI] = useState(false);

  const clientAction = async (formData: FormData) => {
    const parsedAmount = parseFloat(amount);

    if (!amount.trim() || !Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setAlertMessage("Please enter an amount greater than 0");
      setAlertType("error");
      return;
    }

    setIsLoading(true);
    setAlertMessage(null);

    formData.set("amount", parsedAmount.toString());
    formData.set("category", category);

    const { error } = await addExpenseRecord(formData);

    if (error) {
      setAlertMessage(`Error: ${error}`);
      setAlertType("error");
    } else {
      setAlertMessage("Expense record added successfully!");
      setAlertType("success");
      formRef.current?.reset();
      setAmount("");
      setCategory("");
      setDescription("");
    }

    setIsLoading(false);
  };

  const handleAISuggestCategory = async () => {
    if (!description.trim()) {
      setAlertMessage("Please enter a description first");
      setAlertType("error");
      return;
    }

    setIsCategorizingAI(true);
    setAlertMessage(null);

    try {
      const result = await suggestCategory(description);
      if (result.error) {
        setAlertMessage(`AI Suggestion: ${result.error}`);
        setAlertType("error");
      } else {
        setCategory(result.category);
        setAlertMessage(`AI suggested category: ${result.category}`);
        setAlertType("success");
      }
    } catch {
      setAlertMessage("Failed to get AI category suggestion");
      setAlertType("error");
    } finally {
      setIsCategorizingAI(false);
    }
  };

  return (
    <section className="card-3d card-3d-lift p-5 sm:p-6">
      {/* Header */}
      <div className="flex items-start gap-3">
        <span className="icon-3d h-11 w-11 shrink-0 rounded-xl">
          <CreditCard className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <h2 className="text-lg font-bold tracking-tight text-[var(--text-strong)] sm:text-xl">
            Add new expense
          </h2>
          <p className="mt-0.5 text-xs text-[var(--text-soft)] sm:text-[13px]">
            Log a transaction and let AI pick the category for you
          </p>
        </div>
      </div>

      <div className="hairline my-5" />

      <form
        ref={formRef}
        onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(formRef.current!);
          clientAction(formData);
        }}
        className="space-y-4 sm:space-y-5"
      >
        {/* Description + date */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="text"
              className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--text-soft)]"
            >
              <Sparkles className="h-3.5 w-3.5 text-blue-400" />
              Description
            </label>
            <div className="relative">
              <input
                type="text"
                id="text"
                name="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="input-3d py-2.5 pl-3 pr-12 text-sm"
                placeholder="Coffee, groceries, fuel..."
                required
              />
              <button
                type="button"
                onClick={handleAISuggestCategory}
                disabled={isCategorizingAI || !description.trim()}
                className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg border border-blue-400/30 bg-blue-500/15 text-blue-300 transition-all duration-200 hover:bg-blue-500/25 disabled:cursor-not-allowed disabled:opacity-40"
                title="Suggest a category with AI"
                aria-label="Suggest a category with AI"
              >
                {isCategorizingAI ? (
                  <span className="h-3 w-3 animate-spin rounded-full border-2 border-blue-300/30 border-t-blue-300" />
                ) : (
                  <Sparkles className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="date"
              className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--text-soft)]"
            >
              <CalendarDays className="h-3.5 w-3.5 text-blue-400" />
              Date
            </label>
            <input
              type="date"
              name="date"
              id="date"
              className="input-3d px-3 py-2.5 text-sm"
              required
              onFocus={(e) => {
                try {
                  e.currentTarget.showPicker?.();
                } catch {
                  /* picker is optional (Safari/Firefox) */
                }
              }}
            />
          </div>
        </div>

        {/* Category + amount */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="category"
              className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--text-soft)]"
            >
              <Tag className="h-3.5 w-3.5 text-blue-400" />
              Category
            </label>
            <select
              id="category"
              name="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="input-3d cursor-pointer px-3 py-2.5 text-sm"
              required
            >
              <option value="" disabled>
                Select category...
              </option>
              <option value="Food">Food &amp; Dining</option>
              <option value="Transportation">Transportation</option>
              <option value="Shopping">Shopping</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Bills">Bills &amp; Utilities</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="amount"
              className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--text-soft)]"
            >
              <span className="flex h-3.5 w-3.5 items-center justify-center text-blue-400">
                ₹
              </span>
              Amount
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-[var(--text-soft)]">
                ₹
              </span>
              <input
                type="number"
                name="amount"
                id="amount"
                min="0"
                max="1000000"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                inputMode="decimal"
                className="input-3d py-2.5 pl-7 pr-3 text-sm font-semibold tabular-nums"
                placeholder="0.00"
                aria-label="Amount in Indian Rupees"
                required
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="btn-3d w-full px-5 py-3 text-sm sm:py-3.5 sm:text-[15px]"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Processing...
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" strokeWidth={2.6} />
              Add expense
            </>
          )}
        </button>
      </form>

      {alertMessage && (
        <div
          role="status"
          className={`mt-5 flex items-start gap-3 rounded-xl border p-3.5 text-sm ${
            alertType === "success"
              ? "border-blue-400/30 bg-blue-500/10 text-blue-200"
              : "border-red-400/30 bg-red-500/10 text-red-200"
          }`}
        >
          {alertType === "success" ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
          ) : (
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
          )}
          <p className="font-medium leading-relaxed">{alertMessage}</p>
        </div>
      )}
    </section>
  );
};

export default AddRecord;
