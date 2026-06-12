"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { BottomNav } from "@/components/layout/BottomNav"
import { HomeModule } from "@/components/modules/HomeModule"
import { ChatModule } from "@/components/modules/ChatModule"
import { WalletModule } from "@/components/modules/WalletModule"
import { ServicesModule } from "@/components/modules/ServicesModule"
import { ProfileModule } from "@/components/modules/ProfileModule"
import { ExchangeModule } from "@/components/modules/ExchangeModule"

export default function Page() {
  const [activeTab, setActiveTab] = useState("home")

  const renderModule = () => {
    switch (activeTab) {
      case "home":
        return <HomeModule onNavigate={setActiveTab} />
      case "chats":
        return <ChatModule />
      case "exchange":
        return <ExchangeModule />
      case "wallet":
        return <WalletModule />
      case "services":
        return <ServicesModule />
      case "profile":
        return <ProfileModule />
      default:
        return <HomeModule onNavigate={setActiveTab} />
    }
  }

  return (
    <main className="min-h-screen bg-background text-foreground max-w-md mx-auto px-6 pt-12 overflow-x-hidden relative">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
        >
          {renderModule()}
        </motion.div>
      </AnimatePresence>

      <BottomNav activeTab={activeTab === 'wallet' ? 'home' : activeTab} onTabChange={setActiveTab} />
      
      {/* Decorative background elements */}
      <div className="fixed top-[-10%] right-[-10%] w-[80%] h-[40%] bg-primary/10 blur-[120px] rounded-full -z-10" />
      <div className="fixed bottom-[10%] left-[-10%] w-[60%] h-[30%] bg-secondary/5 blur-[100px] rounded-full -z-10" />
    </main>
  )
}
