"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Mail,
  MapPin,
  Linkedin,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { siteConfig } from "@/lib/data";

const XIcon = ({ size = 18 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const contactSchema = z.object({
  organization: z.string().min(2, "소속/조직명을 2자 이상 입력해주세요."),
  email: z.string().email("올바른 이메일 주소를 입력해주세요."),
  interest: z.string().min(2, "관심 분야를 2자 이상 입력해주세요."),
  message: z.string().min(10, "메시지를 10자 이상 입력해주세요."),
  honeypot: z.string().max(0),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function ContactSection() {
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { honeypot: "" },
  });

  async function onSubmit(data: ContactFormData) {
    if (data.honeypot) return;
    setSubmitStatus("loading");
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setSubmitStatus("success");
    reset();
    setTimeout(() => setSubmitStatus("idle"), 4000);
  }

  const contactInfo = [
    {
      icon: Mail,
      label: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
    },
    { icon: MapPin, label: siteConfig.location, href: null },
    {
      icon: XIcon,
      label: "@sama",
      href: siteConfig.twitter,
    },
    { icon: Linkedin, label: "Sam Altman", href: siteConfig.linkedin },
  ];

  const inputBaseClass =
    "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder-foreground-secondary/50 transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/30";

  return (
    <section id="contact" className="py-24 bg-background-secondary md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="mb-3 font-mono text-sm text-accent">// Contact</p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            투자 문의
          </h2>
          <p className="mt-4 max-w-lg text-base text-foreground-secondary">
            투자 파트너십, 사업 제안, 또는 협업에 관심이 있으시면 아래 양식을
            통해 연락해주세요.
          </p>
        </motion.div>

        <div className="grid gap-12 md:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-2 space-y-6"
          >
            {contactInfo.map((item) => {
              const Icon = item.icon;
              const content = (
                <div className="flex items-center gap-4 group">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                    <Icon size={18} />
                  </div>
                  <span className="text-sm text-foreground-secondary group-hover:text-foreground transition-colors">
                    {item.label}
                  </span>
                </div>
              );

              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target={
                    item.href.startsWith("http") ? "_blank" : undefined
                  }
                  rel={
                    item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                >
                  {content}
                </a>
              ) : (
                <div key={item.label}>{content}</div>
              );
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-3"
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="rounded-xl border border-border bg-card p-6 sm:p-8"
            >
              <div className="hidden" aria-hidden="true">
                <input
                  tabIndex={-1}
                  autoComplete="off"
                  {...register("honeypot")}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="organization"
                    className="mb-1.5 block text-sm font-medium text-foreground"
                  >
                    소속 / 조직명
                  </label>
                  <input
                    id="organization"
                    placeholder="투자사 또는 기업명"
                    className={`${inputBaseClass} ${errors.organization ? "border-red-400 focus:border-red-400 focus:ring-red-400/30" : ""}`}
                    {...register("organization")}
                  />
                  {errors.organization && (
                    <p className="mt-1 text-xs text-red-400">
                      {errors.organization.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-sm font-medium text-foreground"
                  >
                    이메일
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="contact@company.com"
                    className={`${inputBaseClass} ${errors.email ? "border-red-400 focus:border-red-400 focus:ring-red-400/30" : ""}`}
                    {...register("email")}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-400">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="interest"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  관심 분야
                </label>
                <input
                  id="interest"
                  placeholder="AI 투자, 에너지, 파트너십 등"
                  className={`${inputBaseClass} ${errors.interest ? "border-red-400 focus:border-red-400 focus:ring-red-400/30" : ""}`}
                  {...register("interest")}
                />
                {errors.interest && (
                  <p className="mt-1 text-xs text-red-400">
                    {errors.interest.message}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  메시지
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="투자 제안이나 협업 내용을 작성해주세요."
                  className={`${inputBaseClass} resize-none ${errors.message ? "border-red-400 focus:border-red-400 focus:ring-red-400/30" : ""}`}
                  {...register("message")}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-400">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={
                  submitStatus === "loading" || submitStatus === "success"
                }
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white transition-all hover:bg-accent-hover disabled:opacity-60 disabled:cursor-not-allowed sm:w-auto"
              >
                {submitStatus === "loading" && (
                  <Loader2 size={16} className="animate-spin" />
                )}
                {submitStatus === "success" && <CheckCircle2 size={16} />}
                {submitStatus === "error" && <AlertCircle size={16} />}
                {submitStatus === "idle" && <Send size={16} />}
                {submitStatus === "loading"
                  ? "전송 중..."
                  : submitStatus === "success"
                    ? "전송 완료!"
                    : submitStatus === "error"
                      ? "전송 실패"
                      : "제안서 전송"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
