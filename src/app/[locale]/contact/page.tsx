"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTranslations } from "next-intl";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  subject: z.string().min(1),
  message: z.string().min(10),
});

type ContactFormValues = z.infer<typeof schema>;

export default function ContactPage() {
  const t = useTranslations("contact");
  const tf = useTranslations("contact.form");
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(schema),
  });

  async function onSubmit(data: ContactFormValues) {
    setServerError(null);
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      setSuccess(true);
      reset();
    } else {
      setServerError(tf("error"));
    }
  }

  const inputClass = (hasError: boolean) =>
    cn(
      "w-full bg-surface-2 border px-4 py-3 font-sans text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold transition-colors",
      hasError ? "border-red-500/60" : "border-surface-2 hover:border-surface-3"
    );

  const infoItems = [
    {
      icon: <MapPin size={18} />,
      label: "Adresse",
      value: "Derb Sidi Bouamar, Médina\nMarrakech 40000, Maroc",
    },
    { icon: <Phone size={18} />, label: "Téléphone", value: "+212 6 00 00 00 00" },
    { icon: <Mail size={18} />, label: "Email", value: "contact@riadDarZitoun.com" },
    { icon: <Clock size={18} />, label: "Disponibilité", value: "24h/24, 7j/7" },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <SectionTitle
            label={t("subtitle")}
            title={t("title")}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12">
          {/* Form */}
          <div>
            {success ? (
              <div className="bg-surface border border-gold/20 p-8 text-center">
                <p className="font-serif text-xl text-gold mb-2">Message envoyé !</p>
                <p className="text-cream/60 font-sans text-sm">{tf("success")}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <input
                      {...register("name")}
                      placeholder={tf("name")}
                      className={inputClass(!!errors.name)}
                    />
                  </div>
                  <div>
                    <input
                      {...register("email")}
                      type="email"
                      placeholder={tf("email")}
                      className={inputClass(!!errors.email)}
                    />
                  </div>
                </div>
                <div>
                  <input
                    {...register("subject")}
                    placeholder={tf("subject")}
                    className={inputClass(!!errors.subject)}
                  />
                </div>
                <div>
                  <textarea
                    {...register("message")}
                    placeholder={tf("message")}
                    rows={6}
                    className={`${inputClass(!!errors.message)} resize-none`}
                  />
                </div>
                {serverError && (
                  <p className="text-sm font-sans text-red-400">{serverError}</p>
                )}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gold hover:bg-gold-light disabled:opacity-50 text-background font-sans text-xs font-bold tracking-widest uppercase py-4 transition-colors flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      {tf("sending")}
                    </>
                  ) : (
                    tf("submit")
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Info + Map */}
          <div className="flex flex-col gap-6">
            <div className="bg-surface border border-surface-2 p-6">
              <div className="flex flex-col gap-5">
                {infoItems.map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <span className="text-gold mt-0.5 flex-shrink-0">{item.icon}</span>
                    <div>
                      <p className="text-xs font-sans font-semibold text-cream/40 uppercase tracking-widest mb-1">
                        {item.label}
                      </p>
                      <p className="text-sm font-sans text-cream/70 whitespace-pre-line leading-relaxed">
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative h-60 border border-surface-2 overflow-hidden">
              <iframe
                title="Localisation Riad Dar Zitoun"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-7.9940%2C31.6200%2C-7.9700%2C31.6400&layer=mapnik&marker=31.6295%2C-7.9811"
                className="w-full h-full grayscale opacity-70"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
