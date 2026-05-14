"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

const schema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(8),
  notes: z.string().optional(),
});

export type GuestInfoValues = z.infer<typeof schema>;

interface GuestInfoFormProps {
  onSubmit: (data: GuestInfoValues) => void;
  defaultValues?: Partial<GuestInfoValues>;
}

export default function GuestInfoForm({ onSubmit, defaultValues }: GuestInfoFormProps) {
  const t = useTranslations("booking.guestInfo");
  const te = useTranslations("booking.errors");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<GuestInfoValues>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  const inputClass = (hasError: boolean) =>
    cn(
      "w-full bg-surface-2 border px-4 py-3 font-sans text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold transition-colors",
      hasError ? "border-red-500/60" : "border-surface-2 hover:border-surface-3"
    );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <h3 className="text-xs font-sans font-semibold text-cream/40 uppercase tracking-widest">
        {t("title")}
      </h3>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <input
            {...register("firstName")}
            placeholder={t("firstName")}
            className={inputClass(!!errors.firstName)}
          />
          {errors.firstName && (
            <p className="mt-1 text-xs font-sans text-red-400">{te("required")}</p>
          )}
        </div>
        <div>
          <input
            {...register("lastName")}
            placeholder={t("lastName")}
            className={inputClass(!!errors.lastName)}
          />
          {errors.lastName && (
            <p className="mt-1 text-xs font-sans text-red-400">{te("required")}</p>
          )}
        </div>
      </div>

      <div>
        <input
          {...register("email")}
          type="email"
          placeholder={t("email")}
          className={inputClass(!!errors.email)}
        />
        {errors.email && (
          <p className="mt-1 text-xs font-sans text-red-400">{te("email")}</p>
        )}
      </div>

      <div>
        <input
          {...register("phone")}
          type="tel"
          placeholder={t("phone")}
          className={inputClass(!!errors.phone)}
        />
        {errors.phone && (
          <p className="mt-1 text-xs font-sans text-red-400">{te("phone")}</p>
        )}
      </div>

      <div>
        <textarea
          {...register("notes")}
          placeholder={t("notesPlaceholder")}
          rows={3}
          className={`${inputClass(false)} resize-none`}
        />
      </div>

      <button
        type="submit"
        className="w-full bg-surface-2 hover:bg-surface-3 border border-gold/30 hover:border-gold text-gold font-sans text-xs font-bold tracking-widest uppercase py-3 transition-all"
      >
        Continuer vers le paiement →
      </button>
    </form>
  );
}
