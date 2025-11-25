
import { Language } from './types';

export const translations = {
  en: {
    // Auth
    welcomeBack: "Welcome Back",
    createAccount: "Create Account",
    loginSubtitle: "Sign in to continue your journey.",
    registerSubtitle: "Join the most exciting dating community.",
    email: "Email Address",
    password: "Password",
    name: "Full Name",
    age: "Age",
    forgotPassword: "Forgot Password?",
    login: "Log In",
    register: "Sign Up",
    noAccount: "Don't have an account?",
    hasAccount: "Already have an account?",
    verifyEmail: "Verify Email",
    enterOtp: "Enter the code sent to your email.",
    verify: "Verify",
    resetPassword: "Reset Password",
    newPassword: "New Password",
    confirmPassword: "Confirm Password",
    sendCode: "Send Code",
    
    // Onboarding
    basics: "The Basics",
    whoAreYou: "First things first. Who are you?",
    gender: "Gender",
    man: "Man",
    woman: "Woman",
    nonBinary: "Non-binary",
    lifestyle: "Lifestyle",
    habits: "A few details about your habits.",
    height: "Height",
    drinking: "Drinking",
    smoking: "Smoking",
    passions: "Passions",
    selectPassions: "Select things that light you up.",
    photos: "Photo Gallery",
    addPhotos: "Show your best self.",
    bio: "The Bio",
    bioPlaceholder: "I enjoy long walks...",
    continue: "Continue",
    enterApp: "Enter Spark",
    
    // Adult / Goals
    relationshipGoal: "Looking For",
    longTerm: "Long-term Partner",
    shortTerm: "Short-term Fun",
    friends: "Friends",
    figuringItOut: "Figuring it out",
    hookup: "Hookup / ONS",
    casualSex: "Casual Sex",
    orgy: "Group Fun / Orgy",
    kink: "Kink / BDSM",
    
    // Profile
    editProfile: "Edit Profile",
    settings: "Settings",
    language: "Language",
    premium: "Premium",
    getPremium: "Get Premium",
    premiumDesc: "Unlock NSFW filters & unlimited swipes",
    ghostMode: "Ghost Mode",
    notifications: "Notifications",
    logOut: "Log Out",
    
    // Nav
    discover: "Discover",
    matches: "Matches",
    profile: "Profile"
  },
  ru: {
    // Auth
    welcomeBack: "С возвращением",
    createAccount: "Создать аккаунт",
    loginSubtitle: "Войдите, чтобы продолжить.",
    registerSubtitle: "Присоединяйтесь к лучшему сообществу.",
    email: "Электронная почта",
    password: "Пароль",
    name: "Полное имя",
    age: "Возраст",
    forgotPassword: "Забыли пароль?",
    login: "Войти",
    register: "Регистрация",
    noAccount: "Нет аккаунта?",
    hasAccount: "Уже есть аккаунт?",
    verifyEmail: "Подтверждение",
    enterOtp: "Введите код, отправленный на почту.",
    verify: "Подтвердить",
    resetPassword: "Сброс пароля",
    newPassword: "Новый пароль",
    confirmPassword: "Подтвердите пароль",
    sendCode: "Отправить код",
    
    // Onboarding
    basics: "Основное",
    whoAreYou: "Кто вы?",
    gender: "Пол",
    man: "Мужчина",
    woman: "Женщина",
    nonBinary: "Небинарный",
    lifestyle: "Образ жизни",
    habits: "Немного о привычках.",
    height: "Рост",
    drinking: "Алкоголь",
    smoking: "Курение",
    passions: "Увлечения",
    selectPassions: "Выберите, что вам нравится.",
    photos: "Галерея",
    addPhotos: "Покажите себя.",
    bio: "О себе",
    bioPlaceholder: "Я люблю долгие прогулки...",
    continue: "Продолжить",
    enterApp: "Войти в Spark",

    // Adult / Goals
    relationshipGoal: "Я ищу",
    longTerm: "Серьезные отношения",
    shortTerm: "Краткосрочное веселье",
    friends: "Друзья",
    figuringItOut: "Пока не знаю",
    hookup: "Секс на одну ночь",
    casualSex: "Секс без обязательств",
    orgy: "Групповой секс / Оргия",
    kink: "Кинк / БDSM",

    // Profile
    editProfile: "Редактировать",
    settings: "Настройки",
    language: "Язык",
    premium: "Премиум",
    getPremium: "Купить Премиум",
    premiumDesc: "Открой NSFW фильтры и безлимит",
    ghostMode: "Режим призрака",
    notifications: "Уведомления",
    logOut: "Выйти",

    // Nav
    discover: "Поиск",
    matches: "Чаты",
    profile: "Профиль"
  }
};

export const getTranslation = (lang: Language, key: keyof typeof translations['en']) => {
  return translations[lang][key] || translations['en'][key];
};
