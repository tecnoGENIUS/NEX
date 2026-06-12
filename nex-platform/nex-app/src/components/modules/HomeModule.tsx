"use client"

import { GlassCard } from "@/components/ui/GlassCard"
import { NexButton } from "@/components/ui/NexButton"
import { Wallet, MessageCircle, Grid, ArrowRight, Zap, Sparkles } from "lucide-react"
import { motion } from "framer-motion"
import { useLanguage } from "@/lib/LanguageContext"

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
}

export function HomeModule({ onNavigate }: { onNavigate: (id: string) => void }) {
  const { t } = useLanguage()

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="pb-24 space-y-8"
    >
      <motion.header variants={item} className="flex justify-between items-start">
        <div>
          <p className="opacity-40 font-medium">{t('welcome')}</p>
          <h1 className="text-3xl font-bold">Levon</h1>
        </div>
        <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center relative">
          <Sparkles className="w-6 h-6 text-primary" />
          <motion.div 
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute top-0 right-0 w-3 h-3 bg-primary rounded-full border-2 border-background" 
          />
        </div>
      </motion.header>

      <motion.div variants={item}>
        <GlassCard className="nex-gradient p-8 text-white relative overflow-hidden group">
          <div className="relative z-10">
            <h3 className="text-white/80 font-medium mb-1">{t('insights_title')}</h3>
            <p className="text-xl font-bold mb-6">{t('insights_msg')}</p>
            <NexButton variant="secondary" size="sm" className="rounded-full shadow-none" onClick={() => alert(t('review_insights'))}>
              {t('review_insights')}
            </NexButton>
          </div>
          <Zap className="absolute top-1/2 right-[-20px] w-48 h-48 -translate-y-1/2 opacity-10 rotate-12 group-hover:rotate-0 transition-transform duration-700" />
        </GlassCard>
      </motion.div>

      <div className="grid grid-cols-2 gap-4">
        <motion.div variants={item}>
          <GlassCard hoverable className="p-6 cursor-pointer h-full" onClick={() => onNavigate('wallet')}>
            <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-primary mb-4">
              <Wallet className="w-6 h-6" />
            </div>
            <h4 className="font-bold mb-1">{t('wallet')}</h4>
            <p className="text-xs opacity-40">{t('currency')} 6,450,000</p>
          </GlassCard>
        </motion.div>
        
        <motion.div variants={item}>
          <GlassCard hoverable className="p-6 cursor-pointer h-full" onClick={() => onNavigate('services')}>
            <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-accent mb-4">
              <Grid className="w-6 h-6" />
            </div>
            <h4 className="font-bold mb-1">{t('services')}</h4>
            <p className="text-xs opacity-40">12 Mini-Apps</p>
          </GlassCard>
        </motion.div>
      </div>

      <motion.section variants={item}>
        <div className="flex justify-between items-center mb-4 px-1">
          <h3 className="font-semibold text-lg">{t('active_exchanges')}</h3>
          <button className="text-primary text-sm font-medium flex items-center gap-1" onClick={() => onNavigate('exchange')}>
            {t('view_all')} <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-3">
          <GlassCard className="flex items-center gap-4 p-4 border-l-4 border-l-primary">
            <div className="w-10 h-10 rounded-xl glass flex items-center justify-center text-primary">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-bold">{t('bill_split')}</h4>
              <p className="text-[10px] opacity-40 italic">Pending approval • {t('currency')} 15,000</p>
            </div>
            <NexButton size="sm" className="h-8 px-4 text-[10px] uppercase tracking-wider" onClick={() => alert(t('approve'))}>
              {t('approve')}
            </NexButton>
          </GlassCard>
        </div>
      </motion.section>
    </motion.div>
  )
}
