"use client"

import { createContext, useContext, useState, ReactNode } from "react"

export type Language = "en" | "hy" | "ru"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

type TranslationKeys = {
  [key in Language]: {
    [key: string]: string
  }
}

const translations: TranslationKeys = {
  en: {
    welcome: "Welcome back,",
    wallet: "Wallet",
    services: "Services",
    chats: "Chats",
    exchange: "Exchange",
    profile: "Profile",
    home: "Home",
    approve: "Approve",
    active_exchanges: "Active Exchanges",
    view_all: "View all",
    total_balance: "Total Balance",
    add_money: "Add Money",
    send: "Send",
    my_cards: "My Cards",
    recent_transactions: "Recent Transactions",
    featured_apps: "Featured Apps",
    marketplace: "Marketplace Highlights",
    node_profile: "Node Profile",
    verified: "Verified Node",
    share_id: "Share ID",
    settings: "Settings",
    language: "Language",
    theme: "Theme",
    dark: "Dark",
    light: "Light",
    logout: "Log Out",
    search: "Search messages...",
    syncing: "Synchronizing Node Data...",
    insights_title: "NEX AI Insights",
    insights_msg: "You spent ֏4,500 less on coffee this week. Move to savings?",
    review_insights: "Review Insights",
    currency: "֏",
    transfer_received: "Transfer Received",
    taxi_booked: "Taxi Booked",
    bill_split: "Bill Split Request",
    secured: "Secured",
    scheduled: "Scheduled"
  },
  hy: {
    welcome: "Բարի գալուստ,",
    wallet: "Դրամապանակ",
    services: "Ծառայություններ",
    chats: "Չաթեր",
    exchange: "Փոխանակում",
    profile: "Պրոֆիլ",
    home: "Գլխավոր",
    approve: "Հաստատել",
    active_exchanges: "Ակտիվ փոխանակումներ",
    view_all: "Տեսնել բոլորը",
    total_balance: "Ընդհանուր հաշվեկշիռ",
    add_money: "Համալրել",
    send: "Ուղարկել",
    my_cards: "Իմ քարտերը",
    recent_transactions: "Վերջին գործարքները",
    featured_apps: "Հանրաճանաչ հավելվածներ",
    marketplace: "Շուկայի առաջարկներ",
    node_profile: "Նոդի պրոֆիլ",
    verified: "Վերիֆիկացված",
    share_id: "Կիսվել ID-ով",
    settings: "Կարգավորումներ",
    language: "Լեզու",
    theme: "Թեմա",
    dark: "Մութ",
    light: "Լույս",
    logout: "Դուրս գալ",
    search: "Փնտրել հաղորդագրություններ...",
    syncing: "Տվյալների սինխրոնիզացում...",
    insights_title: "NEX AI Վերլուծություն",
    insights_msg: "Այս շաբաթ դուք ծախսել եք 4,500 ֏ պակաս սուրճի վրա։ Տեղափոխե՞լ խնայողություններին:",
    review_insights: "Տեսնել ավելին",
    currency: "֏",
    transfer_received: "Փոխանցումը ստացված է",
    taxi_booked: "Տաքսին ամրագրված է",
    bill_split: "Հաշվի բաժանման հարցում",
    secured: "Պաշտպանված",
    scheduled: "Պլանավորված"
  },
  ru: {
    welcome: "С возвращением,",
    wallet: "Кошелек",
    services: "Сервисы",
    chats: "Чаты",
    exchange: "Обмен",
    profile: "Профиль",
    home: "Главная",
    approve: "Одобрить",
    active_exchanges: "Активные обмены",
    view_all: "Все",
    total_balance: "Общий баланс",
    add_money: "Пополнить",
    send: "Отправить",
    my_cards: "Мои карты",
    recent_transactions: "Последние операции",
    featured_apps: "Популярные сервисы",
    marketplace: "Маркетплейс",
    node_profile: "Профиль узла",
    verified: "Верифицирован",
    share_id: "Поделиться ID",
    settings: "Настройки",
    language: "Язык",
    theme: "Тема",
    dark: "Темная",
    light: "Светлая",
    logout: "Выйти",
    search: "Поиск сообщений...",
    syncing: "Синхронизация данных...",
    insights_title: "NEX AI Аналитика",
    insights_msg: "На этой неделе вы потратили на ֏4,500 меньше на кофе. Сохранить?",
    review_insights: "Подробнее",
    currency: "֏",
    transfer_received: "Перевод получен",
    taxi_booked: "Такси заказано",
    bill_split: "Запрос разделения счета",
    secured: "Защищено",
    scheduled: "Запланировано"
  }
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  const t = (key: string) => {
    return translations[language][key] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error("useLanguage must be used within LanguageProvider")
  return context
}
