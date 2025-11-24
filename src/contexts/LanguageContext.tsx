'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface LandingTranslations {
  nav: {
    events: string;
    artists: string;
    about: string;
    language: string;
    submit: string;
    join: string;
  };
  hero: {
    title: string;
    category: string;
    heading: string;
    button: string;
  };
  tabs: {
    labels: { who: string; where: string; how: string };
    titles: [string, string, string];
    descriptions: [string, string, string];
    links: [string, string, string];
    linkTargets: [string, string, string];
  };
  sections: {
    locationsTitle: string;
    locationsDescription: string;
    freshContentTitle: string;
    quickClicksTitle: string;
  };
  quickLinks: { text: string; href: string }[];
}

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
  landing: LandingTranslations;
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
  ,
    landing: {
      nav: {
        events: 'Events',
        artists: 'Artists',
        about: 'About SoW',
        language: 'Language Circles',
        submit: 'Submit Event',
        join: 'Join Us'
      },
      hero: {
        title: 'Konkani Show<br/>Platform',
        category: 'DIGITAL ECOSYSTEM',
        heading: 'Launch and discover verified Konkani shows across Goa, India, and the global diaspora.',
        button: 'Explore the ecosystem'
      },
      tabs: {
        labels: { who: 'Project blueprint', where: 'Trust & safety', how: 'Growth roadmap' },
        titles: [
          'Digitize every Konkani show',
          'Safeguard organizers & audiences',
          'Scale with a sustainable model'
        ],
        descriptions: [
          'Our Scope of Work defines a single mobile-first hub for artists, vendors, and event promoters with poster-led discovery.',
          'Mandatory OTP, ID checks, venue proofs, and moderator reviews keep scams out before a listing goes live.',
          'Start free, then activate premium profiles, homepage features, and regional promo packs to fund long-term impact.'
        ],
        links: [
          'Read the Scope of Work (PDF)',
          'Review verification steps',
          'See the monetization plan'
        ],
        linkTargets: [
          '/konkani-show.pdf',
          '/submit-event',
          '/pricing'
        ]
      },
      sections: {
        locationsTitle: 'Goa to the globe',
        locationsDescription: 'We spotlight Konkani events from the Konkan coast to the Middle East, Europe, North America, and beyond.',
        freshContentTitle: 'Blueprint updates',
        quickClicksTitle: 'Quick actions'
      },
      quickLinks: [
        { text: 'Post a verified <span>show</span> in minutes', href: '/submit-event' },
        { text: 'List your <span>artist profile</span> with media kits', href: '/artists' },
        { text: 'Request a <span>regional promo pack</span>', href: '/contact' }
      ]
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
  ,
    landing: {
      nav: {
        events: 'Karyakram',
        artists: 'Kalakar',
        about: 'SoW Bare',
        language: 'Bhas Circle',
        submit: 'Event Submit Kara',
        join: 'Jod'
      },
      hero: {
        title: 'Konkani Show<br/>Platform',
        category: 'DIGITAL ECOSYSTEM',
        heading: 'Goa, Bharat ani vishv bharile Konkani program launch ani shodha.',
        button: 'Ecosystem Explore Kara'
      },
      tabs: {
        labels: { who: 'Project Blueprint', where: 'Trust & Safety', how: 'Growth Roadmap' },
        titles: [
          'Sagle Konkani show digitize kara',
          'Organizer ani priekshakanchi raksha kara',
          'Sustainable model vachun vadhwa'
        ],
        descriptions: [
          'Amchi SoW ekach mobile-first hub gheun yete jithe kalakar, vendors ani promoters poster-led discovery vaprun disatat.',
          'OTP, ID check, venue proof ani moderator review mule fake listing live honnyapurvi atakta.',
          'Free phase nantar premium profile, homepage feature ani regional promo packs mule platform annik zata.'
        ],
        links: [
          'Scope of Work vacha (PDF)',
          'Verification steps paha',
          'Monetization yojana paha'
        ],
        linkTargets: [
          '/konkani-show.pdf',
          '/submit-event',
          '/pricing'
        ]
      },
      sections: {
        locationsTitle: 'Goa pasun vishv paryant',
        locationsDescription: 'Konkan coast pasun Middle East, Europe ani Americas paryant zalelea Konkani events amhi highlight karta.',
        freshContentTitle: 'Blueprint updates',
        quickClicksTitle: 'Quick actions'
      },
      quickLinks: [
        { text: 'Verified <span>show</span> minutes madhe submit kara', href: '/submit-event' },
        { text: 'Tumcho <span>kalakar profile</span> media kits sah mount kara', href: '/artists' },
        { text: '<span>Regional promo pack</span> sathi vinanti kara', href: '/contact' }
      ]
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
  ,
    landing: {
      nav: {
        events: 'कार्यक्रम',
        artists: 'कलाकार',
        about: 'SoW बारे',
        language: 'भाषा Circle',
        submit: 'Event Submit करा',
        join: 'जोड'
      },
      hero: {
        title: 'कोंकणी शो<br/>Platform',
        category: 'डिजिटल Ecosystem',
        heading: 'गोवा, भारत आणि जगभरातील कोंकणी कार्यक्रम launch आणि शोधा.',
        button: 'Ecosystem Explore करा'
      },
      tabs: {
        labels: { who: 'Project Blueprint', where: 'Trust & Safety', how: 'Growth Roadmap' },
        titles: [
          'प्रत्येक कोंकणी शो digitize करा',
          'आयोजक आणि प्रेक्षकांचे संरक्षण करा',
          'सस्टेनेबल मॉडेलने वाढवा'
        ],
        descriptions: [
          'आमची SoW एकाच mobile-first hub मधून कलाकार, vendors आणि promoters ना poster-led discovery ने एकत्र आणते.',
          'OTP, ID पडताळणी, venue proof आणि moderator review मुळे खोट्या listings live होण्याआधी थांबतात.',
          'Free phase नंतर premium profile, homepage feature आणि regional promo packs platform ला आर्थिक आधार देतात.'
        ],
        links: [
          'Scope of Work वाचा (PDF)',
          'Verification steps पहा',
          'Monetization योजना पहा'
        ],
        linkTargets: [
          '/konkani-show.pdf',
          '/submit-event',
          '/pricing'
        ]
      },
      sections: {
        locationsTitle: 'गोवा ते जग',
        locationsDescription: 'Konkan किनारपट्टीपासून Middle East, Europe आणि Americas पर्यंतच्या कोंकणी events ना आम्ही प्रकाशझोतात आणतो.',
        freshContentTitle: 'Blueprint updates',
        quickClicksTitle: 'त्वरित कृती'
      },
      quickLinks: [
        { text: 'Verified <span>show</span> काही मिनिटांत submit करा', href: '/submit-event' },
        { text: 'आपला <span>कलाकार profile</span> media kit सह यादीत जोडा', href: '/artists' },
        { text: '<span>Regional promo pack</span> साठी विनंती करा', href: '/contact' }
      ]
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
