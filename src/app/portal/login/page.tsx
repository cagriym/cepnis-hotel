"use client";

import { useActionState } from "react";
import { loginAction } from "@/lib/actions/auth-actions";
import { initialFormState } from "@/lib/actions/form-state";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FormMessage } from "@/components/ui/form-message";
import { Input } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";

export default function PortalLoginPage() {
  const [state, action] = useActionState(loginAction, initialFormState);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl items-center px-4 py-12 lg:px-8">
      <div className="grid w-full gap-6 lg:grid-cols-[1fr_0.9fr]">
        <section className="mesh-hero rounded-[2rem] p-8 text-white lg:p-12">
          <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-primary-container)]">
            Panel Access
          </p>
          <h1 className="mt-4 font-serif-display text-5xl">İşletme ve developer panelleri</h1>
          <p className="mt-6 max-w-xl text-sm leading-8 text-white/72">
            Bu giriş ekranı aynı middleware ve rol guard mimarisini besler. Demo kullanıcıları ile
            business, developer ve super admin akışlarını test edebilirsiniz.
          </p>
          <div className="mt-8 space-y-3 text-sm text-white/80">
            <p>`business@cepnis.local` / `business_admin`</p>
            <p>`developer@cepnis.local` / `developer`</p>
            <p>`superadmin@cepnis.local` / `super_admin`</p>
          </div>
          <div className="mt-8">
            <ButtonLink href="/" variant="secondary" className="bg-white text-[var(--color-ink)]">
              Ana sayfaya dön
            </ButtonLink>
          </div>
        </section>
        <Card className="rounded-[2rem] p-8 lg:p-10">
          <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-primary)]">Giriş</p>
          <h2 className="mt-4 font-serif-display text-4xl">Demo oturum başlat</h2>
          <form action={action} className="mt-8 space-y-5">
            <label className="space-y-2 text-sm">
              <span>E-posta</span>
              <Input name="email" type="email" placeholder="business@cepnis.local" required />
            </label>
            <label className="space-y-2 text-sm">
              <span>Rol</span>
              <select
                name="role"
                className="w-full rounded-2xl bg-[var(--color-surface-low)] px-4 py-3 text-sm"
                defaultValue="business_admin"
              >
                <option value="business_admin">business_admin</option>
                <option value="developer">developer</option>
                <option value="super_admin">super_admin</option>
              </select>
            </label>
            <FormMessage state={state} />
            <SubmitButton label="Panele Gir" pendingLabel="Oturum Açılıyor..." className="w-full" />
          </form>
        </Card>
      </div>
    </main>
  );
}
