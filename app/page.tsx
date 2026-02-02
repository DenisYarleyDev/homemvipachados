"use client"

import Image from "next/image"
import { LinkButton } from "@/components/link-button"
import { InstagramIcon, WhatsAppIcon } from "@/components/icons"

export default function LinksPage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Background gradient effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-80 w-80 animate-pulse rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-96 w-96 animate-pulse rounded-full bg-accent/15 blur-3xl" style={{ animationDelay: "1s" }} />
        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-primary/10 blur-3xl" style={{ animationDelay: "2s" }} />
      </div>

      {/* Grid pattern overlay */}
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />

      {/* Hero Image Section */}
      <div className="relative z-10 w-full">
        <div className="animate-fade-in-up relative mx-auto h-64 w-full max-w-sm sm:h-80">
          <Image
            src="/images/profile.png"
            alt="Foto de perfil"
            fill
            className="object-contain object-center drop-shadow-[0_0_25px_rgba(59,130,246,0.5)] [filter:drop-shadow(0_0_15px_rgba(59,130,246,0.4))_drop-shadow(0_0_40px_rgba(59,130,246,0.3))]"
            priority
          />
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center px-4 pb-12 sm:px-6">
        {/* Profile Section */}
        <div className="mb-8 flex flex-col items-center text-center">
          <h1 className="animate-fade-in-up mb-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl" style={{ animationDelay: "100ms" }}>
            <span className="text-xl">Ofertas do Homem VIP</span>
          </h1>
          
          <p className="animate-fade-in-up max-w-sm text-muted-foreground" style={{ animationDelay: "200ms" }}>
            <span className="text-pretty text-sm sm:text-base">As melhores ofertas em roupas masculinas de qualidade, selecionadas para homens que valorizam estilo, bom gosto e economia.</span>
          </p>
          <p className="animate-fade-in-up mt-3 text-sm font-medium text-primary" style={{ animationDelay: "250ms" }}>
            👉 Entre agora no grupo e tenha acesso às promoções exclusivas.
          </p>
        </div>

        {/* Links Section */}
        <div className="w-full max-w-sm space-y-3">
          <LinkButton
            href="https://chat.whatsapp.com/Go2bDUIH00T4bw6MKXJWip?mode=gi_t"
            icon={<WhatsAppIcon className="h-5 w-5" />}
            label="Grupo WhatsApp"
            description="Entre no nosso grupo"
            delay={400}
          />

          <LinkButton
            href="https://www.instagram.com/achadinhos_meli_ofertas?igsh=MTJlYWZ3dHE3MnFmdA=="
            icon={<InstagramIcon className="h-5 w-5" />}
            label="Instagram"
            description="Siga-me no Instagram"
            delay={300}
          />
        </div>

        {/* Footer */}
        <footer className="animate-fade-in-up pt-12 text-center text-sm text-muted-foreground" style={{ animationDelay: "500ms" }}>
          
        </footer>
      </div>
    </main>
  )
}
