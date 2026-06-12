"use client"

import { GlassCard } from "@/components/ui/GlassCard"
import { Grid, ShoppingBag, Car, Utensils, Zap, Shield, Globe } from "lucide-react"
import { useLanguage } from "@/lib/LanguageContext"
import { cn } from "@/lib/utils"

export function ServicesModule() {
  const { t } = useLanguage()

  const services = [
    { id: 1, name: "Taxi", icon: Car, color: "bg-yellow-500/20 text-yellow-500" },
    { id: 2, name: "Food", icon: Utensils, color: "bg-orange-500/20 text-orange-500" },
    { id: 3, name: "Shop", icon: ShoppingBag, color: "bg-purple-500/20 text-purple-500" },
    { id: 4, name: "Bills", icon: Zap, color: "bg-blue-500/20 text-blue-500" },
    { id: 5, name: "Gov", icon: Shield, color: "bg-green-500/20 text-green-500" },
    { id: 6, name: "Travel", icon: Globe, color: "bg-cyan-500/20 text-cyan-500" },
  ]

  return (
    <div className="pb-24">
      <header className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{t('services')}</h1>
        <p className="opacity-40">Intelligent ecosystem at your fingertips</p>
      </header>

      <section className="mb-8">
        <h3 className="font-semibold mb-4 px-1 text-lg">{t('featured_apps')}</h3>
        <div className="grid grid-cols-3 gap-4">
          {services.map((service) => (
            <button key={service.id} className="flex flex-col items-center gap-3" onClick={() => alert(`Opening ${service.name}`)}>
              <div className={cn("w-full aspect-square rounded-[28px] glass flex items-center justify-center transition-transform active:scale-95", service.color)}>
                <service.icon className="w-8 h-8" />
              </div>
              <span className="text-xs font-medium opacity-60">{service.name}</span>
            </button>
          ))}
        </div>
      </section>

      <section>
        <h3 className="font-semibold mb-4 px-1 text-lg">{t('marketplace')}</h3>
        <div className="space-y-4">
          <GlassCard className="relative overflow-hidden h-40 flex flex-col justify-end p-6 group cursor-pointer" onClick={() => alert('Opening Marketplace: Groceries')}>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
            <img 
              src="https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&q=80&w=800" 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              alt="Grocery"
            />
            <div className="relative z-20 text-white">
              <h4 className="font-bold text-xl">Fresh Groceries</h4>
              <p className="text-white/60 text-sm">Delivered in 15 minutes</p>
            </div>
          </GlassCard>

          <GlassCard className="relative overflow-hidden h-40 flex flex-col justify-end p-6 group cursor-pointer" onClick={() => alert('Opening Marketplace: Tech')}>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
            <img 
              src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=800" 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              alt="Tech"
            />
            <div className="relative z-20 text-white">
              <h4 className="font-bold text-xl">NexStore Tech</h4>
              <p className="text-white/60 text-sm">Exclusive member discounts</p>
            </div>
          </GlassCard>
        </div>
      </section>
    </div>
  )
}
