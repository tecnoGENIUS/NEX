"use client"

import { GlassCard } from "@/components/ui/GlassCard"
import { NexButton } from "@/components/ui/NexButton"
import { Search, Plus } from "lucide-react"
import { motion } from "framer-motion"
import { useLanguage } from "@/lib/LanguageContext"

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
}

const item = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0 }
}

export function ChatModule() {
  const { t } = useLanguage()

  const chats = [
    { id: 1, name: "Ani Vardanyan", lastMsg: "Ուղարկեցի ֏5000 ընթրիքի համար 🍕", time: "12:45", unread: 0, avatar: "AV" },
    { id: 2, name: "NEX Ecosystem", lastMsg: t('taxi_booked'), time: "11:20", unread: 1, avatar: "NX" },
    { id: 3, name: "Project Alpha", lastMsg: "Sarah: We need to finalize the docs.", time: "Yesterday", unread: 5, avatar: "PA" },
    { id: 4, name: "Crypto Guild", lastMsg: "Node 7 is back online.", time: "Mon", unread: 0, avatar: "CG" },
  ]

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="flex flex-col h-full"
    >
      <motion.header variants={item} className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">{t('chats')}</h1>
        <NexButton variant="glass" size="icon" className="rounded-full" onClick={() => alert('New Chat')}>
          <Plus className="w-5 h-5" />
        </NexButton>
      </motion.header>

      <motion.div variants={item} className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 opacity-30 w-5 h-5" />
        <input 
          placeholder={t('search')} 
          className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 outline-none focus:border-primary/50 transition-colors"
        />
      </motion.div>

      <div className="space-y-3 flex-1 overflow-y-auto pb-24">
        {chats.map((chat) => (
          <motion.div key={chat.id} variants={item}>
            <GlassCard hoverable className="flex items-center gap-4 p-4 cursor-pointer" onClick={() => alert(`Open chat: ${chat.name}`)}>
              <div className="w-14 h-14 rounded-2xl nex-gradient flex items-center justify-center font-bold text-lg shadow-lg text-white">
                {chat.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <h3 className="font-semibold truncate">{chat.name}</h3>
                  <span className="text-xs opacity-40">{chat.time}</span>
                </div>
                <p className="text-sm opacity-60 truncate">{chat.lastMsg}</p>
              </div>
              {chat.unread > 0 && (
                <div className="bg-primary text-[10px] font-bold px-2 py-1 rounded-full text-white">
                  {chat.unread}
                </div>
              )}
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
