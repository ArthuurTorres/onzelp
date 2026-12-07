"use client";

import { useId, useMemo, useRef, useState } from "react";
import { investmentRanges, leadSchema, type LeadField } from "@/lib/lead-schema";
import { track } from "@/lib/analytics";
import {
  AlertIcon,
  ArrowUpRight,
  BuildingIcon,
  CheckIcon,
  MailIcon,
  ShieldIcon,
  TagIcon,
  UserIcon,
} from "@/components/icons";

type Errors = Partial<Record<LeadField, string>>;
type Status = "idle" | "sending" | "sent" | "unconfigured" | "error";

type FormValues = {
  name: string;
  email: string;
  company: string;
  segment: string;
  goal: string;
  investment: string;
  website: string;
};

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  company: "",
  segment: "",
  goal: "",
  investment: "",
  website: "",
};

const SEGMENT_SUGGESTIONS = [
  "Serviços B2B",
  "Clínica / Saúde",
  "E-commerce",
  "SaaS / Tech",
  "Educação",
  "Imobiliário",
] as const;

const GOAL_TEMPLATES = [
  {
    label: "Escalar leads qualificados",
    text: "Aumentar o volume de oportunidades qualificadas com previsibilidade de custo por contato.",
  },
  {
    label: "Reduzir custo por oportunidade",
    text: "Melhorar a eficiência da verba atual, cortando desperdícios e elevando a taxa de conversão.",
  },
  {
    label: "Reestruturar contas atuais",
    text: "Auditar e reestruturar nossas campanhas de Google Ads e Meta Ads com rastreamento confiável.",
  },
  {
    label: "Estruturar aquisição do zero",
    text: "Desenhar a estratégia inicial de canais, oferta e campanhas para gerar demanda consistente.",
  },
] as const;

const EMAIL_CHECK = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

function isFieldComplete(field: keyof FormValues, value: string): boolean {
  const v = value.trim();
  switch (field) {
    case "name":
    case "company":
    case "segment":
      return v.length >= 2;
    case "email":
      return EMAIL_CHECK.test(v);
    case "goal":
      return v.length >= 10;
    default:
      return false;
  }
}

function inputShellClass(invalid: boolean, complete: boolean) {
  return [
    "w-full rounded-xl border bg-ink/85 text-[0.9375rem] text-fg",
    "placeholder:text-muted-dim/65 transition-[border-color,background-color,box-shadow] duration-200",
    "focus:bg-ink focus:outline-none focus:ring-2",
    invalid
      ? "border-red-400/75 focus:border-red-400 focus:ring-red-400/20"
      : complete
        ? "border-brand/45 hover:border-brand/60 focus:border-brand-bright focus:ring-brand/25"
        : "border-line hover:border-line-strong focus:border-brand-bright focus:ring-brand/25",
  ].join(" ");
}

export function LeadForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const startedRef = useRef(false);
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [notice, setNotice] = useState("");
  const uid = useId();

  const fieldId = (name: string) => `${uid}-${name}`;

  const markStart = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    track("form_start", { form: "diagnostico" });
  };

  const completeness = useMemo(() => {
    const required = ["name", "email", "company", "segment", "goal"] as const;
    const flags = {
      name: isFieldComplete("name", values.name),
      email: isFieldComplete("email", values.email),
      company: isFieldComplete("company", values.company),
      segment: isFieldComplete("segment", values.segment),
      goal: isFieldComplete("goal", values.goal),
    };
    const count = required.filter((k) => flags[k]).length;
    const pct = Math.round((count / required.length) * 100);
    return { flags, count, total: required.length, pct };
  }, [values]);

  function updateField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    markStart();
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key as LeadField]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key as LeadField];
        return next;
      });
    }
    if (status === "error" || status === "unconfigured") {
      setStatus("idle");
      setNotice("");
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? values.name),
      email: String(formData.get("email") ?? values.email),
      company: String(formData.get("company") ?? values.company),
      segment: String(formData.get("segment") ?? values.segment),
      goal: String(formData.get("goal") ?? values.goal),
      investment: String(formData.get("investment") ?? values.investment),
      website: String(formData.get("website") ?? values.website),
    };

    const parsed = leadSchema.safeParse(payload);
    if (!parsed.success) {
      const nextErrors: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !(key in nextErrors)) {
          nextErrors[key as LeadField] = issue.message;
        }
      }
      setErrors(nextErrors);
      setStatus("idle");
      setNotice("");
      const firstKey = Object.keys(nextErrors)[0];
      if (firstKey) {
        const el = form.querySelector<HTMLElement>(`[name="${firstKey}"]`);
        el?.focus();
      }
      return;
    }

    setErrors({});
    setNotice("");
    setStatus("sending");

    try {
      const response = await fetch("/api/diagnostico", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        code?: string;
      };

      if (response.ok && data.ok) {
        setStatus("sent");
        startedRef.current = false;
        track("form_submit_success", { form: "diagnostico" });
        return;
      }

      if (data.code === "INTEGRATION_NOT_CONFIGURED") {
        setStatus("unconfigured");
        setNotice(
          data.message ??
            "O envio ainda não está conectado a um canal de recebimento.",
        );
        track("form_submit_error", { form: "diagnostico", reason: "not_configured" });
        return;
      }

      setStatus("error");
      setNotice(data.message ?? "Não foi possível enviar agora. Tente novamente.");
      track("form_submit_error", { form: "diagnostico", reason: String(response.status) });
    } catch {
      setStatus("error");
      setNotice("Falha de conexão. Verifique sua internet e tente novamente.");
      track("form_submit_error", { form: "diagnostico", reason: "network" });
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-brand/35 bg-gradient-to-b from-brand/[0.11] via-surface/90 to-ink-raised p-8 text-center md:p-10">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl border border-brand/40 bg-brand/20 text-brand-light shadow-[0_14px_34px_-12px_rgba(124,58,237,0.85)]">
          <CheckIcon size={24} />
        </span>
        <p className="mt-5 font-mono text-[0.6875rem] tracking-[0.16em] text-brand-light uppercase">
          Briefing recebido
        </p>
        <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] text-fg">
          Diagnóstico enviado.
        </h3>
        <p className="mx-auto mt-3 max-w-md text-[0.875rem] leading-relaxed text-muted">
          Recebemos o contexto da{" "}
          <span className="font-medium text-fg">{values.company || "sua empresa"}</span>.
          A equipe ONZE entra em contato pelo e-mail{" "}
          <span className="font-medium text-fg">{values.email}</span> para combinar a
          conversa inicial.
        </p>

        <div className="mx-auto mt-6 grid max-w-md grid-cols-2 gap-2.5 text-left">
          <div className="rounded-xl border border-line bg-ink/70 p-3">
            <span className="font-mono text-[0.625rem] text-muted-dim uppercase">Segmento</span>
            <p className="mt-1 truncate text-xs font-medium text-fg">{values.segment}</p>
          </div>
          <div className="rounded-xl border border-line bg-ink/70 p-3">
            <span className="font-mono text-[0.625rem] text-muted-dim uppercase">Verba informada</span>
            <p className="mt-1 truncate text-xs font-medium text-fg">
              {values.investment || "A definir na conversa"}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setValues(INITIAL_VALUES);
            setErrors({});
            setNotice("");
            setStatus("idle");
          }}
          className="mt-7 inline-flex h-10 cursor-pointer items-center justify-center rounded-full border border-line bg-ink/70 px-5 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-bright"
        >
          Enviar outro diagnóstico
        </button>
      </div>
    );
  }

  const goalLen = values.goal.trim().length;
  const readinessLabel =
    completeness.count === completeness.total
      ? "Briefing pronto para envio"
      : completeness.count >= 3
        ? "Quase pronto — complete o objetivo"
        : "Briefing inicial · ~2 min";

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl bg-ink-raised/90 p-5 sm:p-7 md:p-8"
      aria-describedby={`${uid}-privacy`}
    >
      {/* Top Studio Header + Live Readiness Progress */}
      <div className="border-b border-line pb-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[0.625rem] tracking-[0.16em] text-brand-light uppercase">
              Briefing de diagnóstico
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold tracking-[-0.025em] text-fg">
              Solicitar diagnóstico estratégico
            </h3>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-line bg-ink/80 px-3 py-1.5">
            <span
              aria-hidden="true"
              className={`size-1.5 rounded-full transition-colors ${
                completeness.count === completeness.total
                  ? "bg-brand-light shadow-[0_0_10px_rgba(196,162,251,0.9)]"
                  : "bg-brand/70"
              }`}
            />
            <span className="font-mono text-[0.6875rem] font-medium text-fg tabular-nums">
              {completeness.count}/{completeness.total}
            </span>
            <span className="text-[0.6875rem] text-muted-dim">essenciais</span>
          </div>
        </div>

        {/* Live readiness progress bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-[0.6875rem]">
            <span className={completeness.count === completeness.total ? "text-brand-light" : "text-muted"}>
              {readinessLabel}
            </span>
            <span className="font-mono text-muted-dim tabular-nums">{completeness.pct}%</span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand via-brand-bright to-brand-light transition-[width] duration-300"
              style={{ width: `${Math.max(completeness.pct, 4)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Block 01: Contact Identity */}
      <fieldset className="mt-6">
        <legend className="mb-3.5 flex items-center gap-2 font-mono text-[0.6875rem] tracking-[0.14em] text-muted-dim uppercase">
          <span className="text-brand-light">01</span>
          <span>Quem está falando</span>
        </legend>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Nome"
            htmlFor={fieldId("name")}
            error={errors.name}
            complete={completeness.flags.name}
            required
          >
            <div className="relative">
              <UserIcon
                size={15}
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-dim"
              />
              <input
                id={fieldId("name")}
                name="name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={(e) => updateField("name", e.target.value)}
                onFocus={markStart}
                placeholder="Seu nome completo"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? `${fieldId("name")}-error` : undefined}
                className={`${inputShellClass(Boolean(errors.name), completeness.flags.name)} py-2.5 pr-3.5 pl-10`}
              />
            </div>
          </Field>

          <Field
            label="E-mail"
            htmlFor={fieldId("email")}
            error={errors.email}
            complete={completeness.flags.email}
            required
          >
            <div className="relative">
              <MailIcon
                size={15}
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-dim"
              />
              <input
                id={fieldId("email")}
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => updateField("email", e.target.value)}
                onFocus={markStart}
                placeholder="voce@empresa.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? `${fieldId("email")}-error` : undefined}
                className={`${inputShellClass(Boolean(errors.email), completeness.flags.email)} py-2.5 pr-3.5 pl-10`}
              />
            </div>
          </Field>
        </div>
      </fieldset>

      {/* Block 02: Business Context */}
      <fieldset className="mt-6 border-t border-line/70 pt-6">
        <legend className="mb-3.5 flex items-center gap-2 font-mono text-[0.6875rem] tracking-[0.14em] text-muted-dim uppercase">
          <span className="text-brand-light">02</span>
          <span>Contexto do negócio</span>
        </legend>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Empresa"
            htmlFor={fieldId("company")}
            error={errors.company}
            complete={completeness.flags.company}
            required
          >
            <div className="relative">
              <BuildingIcon
                size={15}
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-dim"
              />
              <input
                id={fieldId("company")}
                name="company"
                type="text"
                autoComplete="organization"
                value={values.company}
                onChange={(e) => updateField("company", e.target.value)}
                onFocus={markStart}
                placeholder="Nome da empresa"
                aria-invalid={Boolean(errors.company)}
                aria-describedby={errors.company ? `${fieldId("company")}-error` : undefined}
                className={`${inputShellClass(Boolean(errors.company), completeness.flags.company)} py-2.5 pr-3.5 pl-10`}
              />
            </div>
          </Field>

          <Field
            label="Segmento"
            htmlFor={fieldId("segment")}
            error={errors.segment}
            complete={completeness.flags.segment}
            required
          >
            <div className="relative">
              <TagIcon
                size={15}
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-dim"
              />
              <input
                id={fieldId("segment")}
                name="segment"
                type="text"
                value={values.segment}
                onChange={(e) => updateField("segment", e.target.value)}
                onFocus={markStart}
                placeholder="Ex.: clínica, e-commerce, serviços"
                aria-invalid={Boolean(errors.segment)}
                aria-describedby={errors.segment ? `${fieldId("segment")}-error` : undefined}
                className={`${inputShellClass(Boolean(errors.segment), completeness.flags.segment)} py-2.5 pr-3.5 pl-10`}
              />
            </div>
          </Field>
        </div>

        {/* Quick Segment Chips */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5" aria-label="Atalhos de segmento">
          <span className="mr-1 font-mono text-[0.625rem] text-muted-dim uppercase">
            Atalhos:
          </span>
          {SEGMENT_SUGGESTIONS.map((seg) => {
            const active = values.segment.trim().toLowerCase() === seg.toLowerCase();
            return (
              <button
                key={seg}
                type="button"
                onClick={() => updateField("segment", seg)}
                aria-pressed={active}
                className={`cursor-pointer rounded-full border px-2.5 py-1 text-[0.6875rem] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-bright ${
                  active
                    ? "border-brand/55 bg-brand/20 text-brand-light"
                    : "border-line bg-ink/60 text-muted hover:border-line-strong hover:text-fg"
                }`}
              >
                {seg}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Block 03: Goal & Media Budget */}
      <fieldset className="mt-6 border-t border-line/70 pt-6">
        <legend className="mb-3.5 flex items-center gap-2 font-mono text-[0.6875rem] tracking-[0.14em] text-muted-dim uppercase">
          <span className="text-brand-light">03</span>
          <span>Objetivo & verba de mídia</span>
        </legend>

        <Field
          label="Objetivo principal"
          htmlFor={fieldId("goal")}
          error={errors.goal}
          complete={completeness.flags.goal}
          hint="O que você quer destravar na aquisição?"
          required
        >
          {/* Quick Goal Starters */}
          <div className="mb-2.5 flex flex-wrap gap-1.5" aria-label="Pontos de partida para o objetivo">
            {GOAL_TEMPLATES.map((tpl) => {
              const selected = values.goal.trim() === tpl.text;
              return (
                <button
                  key={tpl.label}
                  type="button"
                  onClick={() => updateField("goal", tpl.text)}
                  aria-pressed={selected}
                  className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-[0.6875rem] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-bright ${
                    selected
                      ? "border-brand/55 bg-brand/18 text-brand-light"
                      : "border-line bg-ink/55 text-muted hover:border-line-strong hover:text-fg"
                  }`}
                >
                  + {tpl.label}
                </button>
              );
            })}
          </div>

          <textarea
            id={fieldId("goal")}
            name="goal"
            rows={3}
            maxLength={800}
            value={values.goal}
            onChange={(e) => updateField("goal", e.target.value)}
            onFocus={markStart}
            placeholder="Descreva o momento do negócio, canais que já usa (se usar) e o resultado esperado."
            aria-invalid={Boolean(errors.goal)}
            aria-describedby={errors.goal ? `${fieldId("goal")}-error` : undefined}
            className={`${inputShellClass(Boolean(errors.goal), completeness.flags.goal)} resize-y px-3.5 py-3 leading-relaxed`}
          />

          <div className="mt-1.5 flex items-center justify-between text-[0.6875rem]">
            <span className={goalLen >= 10 ? "text-brand-light/90" : "text-muted-dim"}>
              {goalLen >= 10
                ? "Contexto mínimo atendido"
                : `Faltam ${Math.max(0, 10 - goalLen)} caracteres para o mínimo`}
            </span>
            <span className="font-mono text-muted-dim tabular-nums">{goalLen}/800</span>
          </div>
        </Field>

        {/* Tactile Investment Range Selector */}
        <div className="mt-5">
          <div className="mb-2.5 flex items-baseline justify-between gap-3">
            <span
              id={`${uid}-investment-label`}
              className="text-[0.75rem] font-medium text-fg/90"
            >
              Faixa de investimento em anúncios
            </span>
            <span className="font-mono text-[0.625rem] tracking-wider text-muted-dim uppercase">
              Opcional
            </span>
          </div>

          <input type="hidden" name="investment" value={values.investment} />

          <div
            role="radiogroup"
            aria-labelledby={`${uid}-investment-label`}
            className="grid gap-2 sm:grid-cols-2"
          >
            {investmentRanges.map((range, idx) => {
              const selected = values.investment === range;
              const spanFull = idx === investmentRanges.length - 1;
              return (
                <button
                  key={range}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => updateField("investment", selected ? "" : range)}
                  className={`flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-[0.8125rem] transition-[border-color,background-color,color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-bright ${
                    spanFull ? "sm:col-span-2" : ""
                  } ${
                    selected
                      ? "border-brand/60 bg-brand/16 text-fg shadow-[0_10px_28px_-18px_rgba(124,58,237,0.9)]"
                      : "border-line bg-ink/65 text-muted hover:border-line-strong hover:bg-ink hover:text-fg"
                  }`}
                >
                  <span>{range}</span>
                  <span
                    aria-hidden="true"
                    className={`grid size-4 shrink-0 place-items-center rounded-full border transition-colors ${
                      selected
                        ? "border-brand-light bg-brand text-white"
                        : "border-line-strong bg-transparent"
                    }`}
                  >
                    {selected ? <CheckIcon size={10} /> : null}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Honeypot: oculto para humanos, ignorado por leitores de tela */}
        <div aria-hidden="true" className="hidden">
          <label htmlFor={fieldId("website")}>Não preencha este campo</label>
          <input
            id={fieldId("website")}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(e) => setValues((prev) => ({ ...prev, website: e.target.value }))}
          />
        </div>
      </fieldset>

      {/* Submit CTA + Trust Footer */}
      <div className="mt-7 border-t border-line pt-6">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group relative inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-brand via-brand-strong to-brand px-6 text-sm font-semibold text-white shadow-[0_18px_42px_-14px_rgba(124,58,237,0.9)] transition-[opacity,transform] duration-200 hover:opacity-95 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-bright disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
          />
          {status === "sending" ? (
            <>
              <span
                aria-hidden="true"
                className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
              />
              <span className="relative">Enviando diagnóstico…</span>
            </>
          ) : (
            <>
              <span className="relative">Enviar e falar com a ONZE</span>
              <ArrowUpRight
                size={16}
                className="relative transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </>
          )}
        </button>

        <div
          id={`${uid}-privacy`}
          className="mt-3.5 flex items-start gap-2.5 text-[0.6875rem] leading-relaxed text-muted-dim"
        >
          <ShieldIcon size={14} className="mt-0.5 shrink-0 text-brand-light/75" />
          <p>
            Usamos seus dados apenas para responder a este contato. Nada de lista de
            e-mail, nada de venda de dados. Ao enviar, você concorda com esse uso.
          </p>
        </div>

        <div aria-live="polite" role="status" className="min-h-0">
          {status === "unconfigured" || status === "error" ? (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-400/35 bg-amber-400/[0.08] px-4 py-3 text-[0.75rem] leading-relaxed text-amber-200">
              <AlertIcon size={16} className="mt-0.5 shrink-0 text-amber-300" />
              <p>{notice}</p>
            </div>
          ) : null}
        </div>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  hint,
  complete,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  complete?: boolean;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-3">
        <label htmlFor={htmlFor} className="text-[0.75rem] font-medium text-fg/90">
          {label}
          {required ? <span className="text-brand-light"> *</span> : null}
        </label>
        <div className="flex items-center gap-2">
          {hint ? <span className="text-[0.625rem] text-muted-dim">{hint}</span> : null}
          {complete && !error ? (
            <span
              aria-hidden="true"
              className="inline-flex size-4 items-center justify-center rounded-full bg-brand/20 text-brand-light"
            >
              <CheckIcon size={10} />
            </span>
          ) : null}
        </div>
      </div>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} className="mt-1.5 flex items-center gap-1.5 text-[0.6875rem] text-red-300">
          <AlertIcon size={12} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}
