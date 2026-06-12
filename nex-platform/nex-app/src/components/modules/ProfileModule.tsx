"use client"

import { GlassCard } from "@/components/ui/GlassCard"
import { NexButton } from "@/components/ui/NexButton"
import { User, Shield, Bell, Settings, LogOut, ChevronRight, Share2, Languages, Moon, Sun } from "lucide-react"
import { useLanguage, Language } from "@/lib/LanguageContext"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export function ProfileModule() {
  const { t, language, setLanguage } = useLanguage()
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true) // eslint-disable-line react-hooks/set-state-in-effect
  }, [])

  if (!mounted) {
    return <div className="pb-24 animate-pulse">Loading...</div>
  }

  return (
    <div className="pb-24">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">{t('node_profile')}</h1>
        <NexButton variant="glass" size="icon" className="rounded-full" onClick={() => alert(t('settings'))}>
          <Settings className="w-5 h-5" />
        </NexButton>
      </header>

      <div className="flex flex-col items-center mb-10">
        <div className="relative group">
          <div className="absolute inset-0 nex-gradient blur-2xl opacity-20 group-hover:opacity-40 transition-opacity" />
          <div className="w-32 h-32 rounded-[40px] nex-gradient p-1 relative z-10">
            <div className="w-full h-full rounded-[38px] bg-background flex items-center justify-center overflow-hidden">
              <User className="w-16 h-16 opacity-20" />
            </div>
          </div>
          <div className="absolute -bottom-2 -right-2 bg-accent w-8 h-8 rounded-full border-4 border-background z-20" />
        </div>
        <h2 className="text-2xl font-bold mt-6">Levon Nex</h2>
        <p className="text-primary font-medium">@levon_node</p>
        <div className="flex gap-2 mt-4">
          <NexButton variant="glass" size="sm" className="rounded-full text-[10px] uppercase tracking-widest px-4" onClick={() => alert(t('verified'))}>
            <Shield className="w-3 h-3" /> {t('verified')}
          </NexButton>
          <NexButton variant="glass" size="sm" className="rounded-full text-[10px] uppercase tracking-widest px-4" onClick={() => alert(t('share_id'))}>
            <Share2 className="w-3 h-3" /> {t('share_id')}
          </NexButton>
        </div>
      </div>

      <div className="space-y-6">
        <section>
          <h3 className="text-xs font-bold uppercase tracking-widest opacity-40 mb-3 px-1">{t('settings')}</h3>
          <div className="space-y-3">
            <GlassCard className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl glass flex items-center justify-center opacity-60">
                  <Languages className="w-5 h-5" />
                </div>
                <span className="font-medium">{t('language')}</span>
              </div>
              <div className="flex gap-2">
                {(['en', 'hy', 'ru'] as Language[]).map((lang) => (
                  <button 
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${language === lang ? 'bg-primary text-white' : 'glass opacity-60'}`}
                  >
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>
            </GlassCard>

            <GlassCard className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl glass flex items-center justify-center opacity-60">
                  {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                </div>
                <span className="font-medium">{t('theme')}</span>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => setTheme('light')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${theme === 'light' ? 'bg-primary text-white' : 'glass opacity-60'}`}
                >
                  {t('light')}
                </button>
                <button 
                  onClick={() => setTheme('dark')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${theme === 'dark' ? 'bg-primary text-white' : 'glass opacity-60'}`}
                >
                  {t('dark')}
                </button>
              </div>
            </GlassCard>
          </div>
        </section>

        <section>
          <h3 className="text-xs font-bold uppercase tracking-widest opacity-40 mb-3 px-1">Preferences</h3>
          <div className="space-y-3">
            {[
              { label: "Notifications", icon: Bell, value: "On" },
              { label: "Privacy & Security", icon: Shield, value: "High" },
            ].map((item, i) => (
              <GlassCard key={i} hoverable className="flex items-center justify-between p-4 cursor-pointer" onClick={() => alert(item.label)}>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl glass flex items-center justify-center opacity-60">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="font-medium">{item.label}</span>
                </div>
                <div className="flex items-center gap-2 opacity-40">
                  <span className="text-sm">{item.value}</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </GlassCard>
            ))}
          </div>
        </section>
      </div>

      <button 
        className="w-full flex items-center justify-center gap-2 mt-10 text-destructive font-semibold p-4 hover:bg-destructive/5 rounded-2xl transition-colors"
        onClick={() => alert(t('logout'))}
      >
        <LogOut className="w-5 h-5" /> {t('logout')}
      </button>
    </div>
  )
}
