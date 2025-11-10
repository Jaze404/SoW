'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Translations {
  navigation: {
    home: string;
    artists: string;
    events: string;
    about: string;
    contact: string;
    login: string;
    register: string;
    language: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: {
      explore: string;
      watch: string;
      join: string;
      register: string;
    };
  };
  stats: {
    artists: string;
    events: string;
    members: string;
    cities: string;
  };
  sections: {
    featuredArtists: string;
    upcomingEvents: string;
    culturalEvents: string;
    readyToStart: string;
    joinCommunity: string;
  };
  buttons: {
    viewAllArtists: string;
    viewAllEvents: string;
    learnMore: string;
    viewProfile: string;
    joinAsArtist: string;
    registerForEvents: string;
  };
  common: {
    loading: string;
    error: string;
    success: string;
    search: string;
    filter: string;
    view: string;
    contact: string;
    rating: string;
    price: string;
    location: string;
    date: string;
    startingFrom: string;
    people: string;
    years: string;
    languages: string;
  };
}

const translations: Record<string, Translations> = {
  en: {
    navigation: {
      home: 'Home',
      artists: 'Artists',
      events: 'Events',
      about: 'About',
      contact: 'Contact',
      login: 'Sign In',
      register: 'Join Us',
      language: 'Language'
    },
    hero: {
      title: 'Konkani Artists',
      subtitle: 'Connect with talented Konkani artists and discover amazing cultural events in your community',
      cta: {
        explore: 'Explore Artists',
        watch: 'Watch Events',
        join: 'Join as Artist',
        register: 'Register for Events'
      }
    },
    stats: {
      artists: 'Talented Artists',
      events: 'Events Hosted',
      members: 'Community Members',
      cities: 'Cities Covered'
    },
    sections: {
      featuredArtists: 'Featured Artists',
      upcomingEvents: 'Upcoming Events',
      culturalEvents: 'Cultural Events',
      readyToStart: 'Ready to Get Started?',
      joinCommunity: 'Join thousands of artists and event organizers in celebrating Konkani culture and creating\u00A0unforgettable experiences'
    },
    buttons: {
      viewAllArtists: 'View All Artists',
      viewAllEvents: 'View All Events',
      learnMore: 'Learn More',
      viewProfile: 'View Profile',
      joinAsArtist: 'Join as Artist',
      registerForEvents: 'Register for Events'
    },
    common: {
      loading: 'Loading...',
      error: 'Something went wrong',
      success: 'Success!',
      search: 'Search',
      filter: 'Filter',
      view: 'View',
      contact: 'Contact',
      rating: 'Rating',
      price: 'Price',
      location: 'Location',
      date: 'Date',
      startingFrom: 'Starting from',
      people: 'people',
      years: 'years',
      languages: 'Languages'
    }
  },
  'konkani-roman': {
    navigation: {
      home: 'Ghar',
      artists: 'Kalakar',
      events: 'Karyakram',
      about: 'Amche Bare',
      contact: 'Sangat',
      login: 'Bhar',
      register: 'Jod',
      language: 'Bhas'
    },
    hero: {
      title: 'Konkani Kalakar',
      subtitle: 'Konkani kalakarank ani amazing cultural events sangat jod ani amche community madhe discover kara',
      cta: {
        explore: 'Kalakar Explore Kara',
        watch: 'Events Watch Kara',
        join: 'Kalakar Mhanun Jod',
        register: 'Events Sathi Register Kara'
      }
    },
    stats: {
      artists: 'Talented Kalakar',
      events: 'Events Hosted',
      members: 'Community Members',
      cities: 'Cities Covered'
    },
    sections: {
      featuredArtists: 'Featured Kalakar',
      upcomingEvents: 'Upcoming Events',
      culturalEvents: 'Cultural Events',
      readyToStart: 'Ready to Get Started?',
      joinCommunity: 'Konkani culture celebrate karnya ani unforgettable experiences create\u00A0karnya sathi thousands of artists ani event organizers sangat jod'
    },
    buttons: {
      viewAllArtists: 'Sagle Kalakar View Kara',
      viewAllEvents: 'Sagle Events View Kara',
      learnMore: 'Learn More',
      viewProfile: 'Profile View Kara',
      joinAsArtist: 'Kalakar Mhanun Jod',
      registerForEvents: 'Events Sathi Register Kara'
    },
    common: {
      loading: 'Loading...',
      error: 'Kahi chuk zali',
      success: 'Success!',
      search: 'Search',
      filter: 'Filter',
      view: 'View',
      contact: 'Sangat',
      rating: 'Rating',
      price: 'Price',
      location: 'Location',
      date: 'Date',
      startingFrom: 'Starting from',
      people: 'people',
      years: 'years',
      languages: 'Languages'
    }
  },
  'konkani-devanagari': {
    navigation: {
      home: 'घर',
      artists: 'कलाकार',
      events: 'कार्यक्रम',
      about: 'आमचे बारे',
      contact: 'संगत',
      login: 'भर',
      register: 'जोड',
      language: 'भाषा'
    },
    hero: {
      title: 'कोंकणी कलाकार',
      subtitle: 'कोंकणी कलाकारांक आणि amazing cultural events संगत जोड आणि आमचे community मधे discover करा',
      cta: {
        explore: 'कलाकार Explore करा',
        watch: 'Events Watch करा',
        join: 'कलाकार म्हणून जोड',
        register: 'Events साठी Register करा'
      }
    },
    stats: {
      artists: 'Talented कलाकार',
      events: 'Events Hosted',
      members: 'Community Members',
      cities: 'Cities Covered'
    },
    sections: {
      featuredArtists: 'Featured कलाकार',
      upcomingEvents: 'Upcoming Events',
      culturalEvents: 'Cultural Events',
      readyToStart: 'Ready to Get Started?',
      joinCommunity: 'कोंकणी culture celebrate करण्यासाठी आणि unforgettable experiences create\u00A0करण्यासाठी thousands of artists आणि event organizers संगत जोड'
    },
    buttons: {
      viewAllArtists: 'सगळे कलाकार View करा',
      viewAllEvents: 'सगळे Events View करा',
      learnMore: 'Learn More',
      viewProfile: 'Profile View करा',
      joinAsArtist: 'कलाकार म्हणून जोड',
      registerForEvents: 'Events साठी Register करा'
    },
    common: {
      loading: 'Loading...',
      error: 'काही चुक झाली',
      success: 'Success!',
      search: 'Search',
      filter: 'Filter',
      view: 'View',
      contact: 'संगत',
      rating: 'Rating',
      price: 'Price',
      location: 'Location',
      date: 'Date',
      startingFrom: 'Starting from',
      people: 'people',
      years: 'years',
      languages: 'Languages'
    }
  }
};

interface LanguageContextType {
  language: string;
  setLanguage: (lang: string) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState('en');

  useEffect(() => {
    // Get saved language from localStorage
    const savedLanguage = localStorage.getItem('konkani-platform-language');
    if (savedLanguage && translations[savedLanguage]) {
      setLanguageState(savedLanguage);
    }
  }, []);

  const setLanguage = (lang: string) => {
    setLanguageState(lang);
    localStorage.setItem('konkani-platform-language', lang);
    document.documentElement.setAttribute('data-lang', lang);
  };

  const t = translations[language] || translations.en;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
