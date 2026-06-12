"use client"

import { GlassCard } from "@/components/ui/GlassCard"
import { Repeat, ArrowUpRight, MessageCircle, ShoppingBag, Terminal } from "lucide-react"
import { motion } from "framer-motion"
import { useLanguage } from "@/lib/LanguageContext"
import { cn } from "@/lib/utils"

export function ExchangeModule() {
  const { t } = useLanguage()

  const exchanges = [
    { id: 1, type: "payment", title: t('transfer_received'), desc: "From @sarah_node", amount: `+${t('currency')} 150,000`, icon: ArrowUpRight, color: "text-accent" },
    { id: 2, type: "service", title: t('taxi_booked'), desc: "To Zvartnots Airport", amount: t('scheduled'), icon: ShoppingBag, color: "text-primary" },
    { id: 3, type: "message", title: "New Encryption Key", desc: "Node connectivity secured", amount: t('secured'), icon: Terminal, color: "opacity-40" },
    { id: 4, type: "payment", title: t('bill_split'), desc: "Dinner at Sherep", amount: `-${t('currency')} 45,000`, icon: Repeat, color: "" },
  ]

  return (
    <div className="pb-24">
      <header className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{t('exchange')}</h1>
        <p className="opacity-40">Unified value flow of your network</p>
      </header>

      <div className="space-y-4">
        {exchanges.map((ex, i) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={ex.id}
          >
            <GlassCard className="flex items-center gap-4 p-5 cursor-pointer" onClick={() => alert(`Exchange details: ${ex.title}`)}>
              <div className={cn("w-12 h-12 rounded-2xl glass flex items-center justify-center", ex.color)}>
                <ex.icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold">{ex.title}</h4>
                <p className="text-xs opacity-40">{ex.desc}</p>
              </div>
              <div className="text-right">
                <span className={cn("font-bold block", ex.color)}>{ex.amount}</span>
                <span className="text-[10px] opacity-20 uppercase tracking-tighter">12:30 PM</span>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-xs opacity-40">
          <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
          {t('syncing')}
        </div>
      </div>
    </div>
  )
}
