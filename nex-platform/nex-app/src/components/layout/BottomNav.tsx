"use client"

import { Language } from "@/lib/LanguageContext"
import { Home, MessageCircle, Repeat, Grid, User } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { useLanguage } from "@/lib/LanguageContext"

export function BottomNav({ activeTab, onTabChange }: { activeTab: string, onTabChange: (id: string) => void }) {
  const { t } = useLanguage()

  const tabs = [
    { id: 'home', label: t('home'), icon: Home },
    { id: 'chats', label: t('chats'), icon: MessageCircle },
    { id: 'exchange', label: t('exchange'), icon: Repeat },
    { id: 'services', label: t('services'), icon: Grid },
    { id: 'profile', label: t('profile'), icon: User },
  ]

  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 pb-8 z-50 pointer-events-none">
      <div className="max-w-md mx-auto glass rounded-[32px] p-2 flex justify-between items-center shadow-2xl pointer-events-auto">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id
          const Icon = tab.icon
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "relative flex flex-col items-center justify-center py-2 px-3 sm:px-4 rounded-2xl transition-colors min-w-[64px]",
                isActive ? "text-primary" : "opacity-40 hover:opacity-60"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-primary/10 rounded-2xl -z-10"
                  transition={{ type: "spring", duration: 0.5 }}
                />
              )}
              <Icon className="w-6 h-6" />
              <span className="text-[9px] mt-1 font-black uppercase tracking-tighter">{tab.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
