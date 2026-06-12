"use client"

import { GlassCard } from "@/components/ui/GlassCard"
import { NexButton } from "@/components/ui/NexButton"
import { CreditCard, ArrowUpRight, ArrowDownLeft, Plus, Smartphone } from "lucide-react"
import { useLanguage } from "@/lib/LanguageContext"
import { cn } from "@/lib/utils"

export function WalletModule() {
  const { t } = useLanguage()

  return (
    <div className="space-y-8 pb-24">
      <header className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">{t('wallet')}</h1>
        <NexButton variant="glass" size="icon" className="rounded-full" onClick={() => alert('Device Sync')}>
          <Smartphone className="w-5 h-5" />
        </NexButton>
      </header>

      <GlassCard className="bg-gradient-to-br from-white/10 to-transparent p-8 border-white/20 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[64px] rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/40 transition-colors" />
        <p className="opacity-40 mb-1 text-sm font-medium uppercase tracking-wider">{t('total_balance')}</p>
        <h2 className="text-4xl font-bold mb-8">{t('currency')} 6,450,000</h2>
        <div className="flex gap-3">
          <NexButton className="flex-1 rounded-2xl h-14" onClick={() => alert(t('add_money'))}>
            <Plus className="w-5 h-5" /> {t('add_money')}
          </NexButton>
          <NexButton variant="glass" className="flex-1 rounded-2xl h-14" onClick={() => alert(t('send'))}>
            <ArrowUpRight className="w-5 h-5" /> {t('send')}
          </NexButton>
        </div>
      </GlassCard>

      <section>
        <div className="flex justify-between items-center mb-4 px-1">
          <h3 className="font-semibold text-lg">{t('my_cards')}</h3>
          <button className="text-primary text-sm font-medium" onClick={() => alert('View all cards')}>{t('view_all')}</button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 no-scrollbar">
          <div className="min-w-[280px] h-44 bg-gradient-to-br from-primary to-blue-600 rounded-[32px] p-6 flex flex-col justify-between shadow-xl shadow-primary/20 text-white cursor-pointer" onClick={() => alert('Card Details')}>
            <div className="flex justify-between items-start">
              <CreditCard className="w-8 h-8 opacity-80" />
              <span className="font-bold text-xl italic opacity-80">NEX</span>
            </div>
            <div>
              <p className="text-white/60 text-xs mb-1">Virtual Node Card</p>
              <p className="text-lg font-mono tracking-widest">•••• 4412</p>
            </div>
          </div>
          <div className="min-w-[280px] h-44 glass border-white/10 rounded-[32px] p-6 flex flex-col justify-between cursor-pointer" onClick={() => alert('Issue Card')}>
            <div className="flex justify-between items-start opacity-40">
              <Plus className="w-8 h-8" />
            </div>
            <p className="font-medium">Issue New Card</p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="font-semibold text-lg mb-4 px-1">{t('recent_transactions')}</h3>
        <div className="space-y-3">
          {[
            { name: "Yandex Taxi", type: "Taxi", amount: -1500, icon: ArrowUpRight, color: "" },
            { name: "Salary", type: "Node Corp", amount: +1200000, icon: ArrowDownLeft, color: "text-accent" },
            { name: "SAS Supermarket", type: "Food", amount: -8500, icon: ArrowUpRight, color: "" },
          ].map((tx, i) => (
            <GlassCard key={i} className="flex items-center gap-4 p-4 cursor-pointer" onClick={() => alert(`Tx Details: ${tx.name}`)}>
              <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center">
                <tx.icon className={cn("w-5 h-5", tx.amount > 0 ? "text-accent" : "")} />
              </div>
              <div className="flex-1">
                <h4 className="font-medium">{tx.name}</h4>
                <p className="text-xs opacity-40">{tx.type}</p>
              </div>
              <span className={cn("font-bold", tx.amount > 0 ? "text-accent" : "")}>
                {tx.amount > 0 ? "+" : ""}{t('currency')} {Math.abs(tx.amount).toLocaleString()}
              </span>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  )
}
