'use client';

import { useRouter } from 'next/navigation';
import { SignInPage, type Testimonial } from '@/components/ui/sign-in';

const heroImage = "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1600&q=80";

const testimonials: Testimonial[] = [
  {
    avatarSrc: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    name: "Rhea D’Souza",
    handle: "@konkani.collective",
    text: "Logging in daily helps us manage artists and organizers quicker than email threads ever could.",
  },
  {
    avatarSrc: "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=200&q=80",
    name: "Melroy Fernandes",
    handle: "@gulfscene",
    text: "The dashboard keeps submissions transparent for our entire programming crew.",
  },
];

const demoAccounts = [
  { email: 'artist@example.com', role: 'artist' },
  { email: 'organizer@example.com', role: 'organizer' },
  { email: 'viewer@example.com', role: 'viewer' },
];

export default function LoginPage() {
  const router = useRouter();

  const handleSignIn = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get('email') || '').trim();
    const password = String(formData.get('password') || '').trim();

    const demoMatch = demoAccounts.find((acc) => acc.email === email && password === 'demo123');
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (demoMatch) {
      if (demoMatch.role === 'artist') router.push('/profile?role=artist');
      else if (demoMatch.role === 'organizer') router.push('/profile?role=organizer');
      else router.push('/profile?role=viewer');
      return;
    }

    router.push('/profile');
  };

  const handleGoogleSignIn = () => {
    alert('Google sign-in coming soon.');
  };

  const handleResetPassword = () => {
    router.push('/forgot-password');
  };

  const handleCreateAccount = () => {
    router.push('/register');
  };

  return (
    <div className="bg-[#050505] text-white">
      <SignInPage
        title={<span className="font-light tracking-tight">Welcome back to Konkanishow</span>}
        description="Access your cultural ops workspace, review submissions, and keep the community flowing."
        heroImageSrc={heroImage}
        testimonials={testimonials}
        onSignIn={handleSignIn}
        onGoogleSignIn={handleGoogleSignIn}
        onResetPassword={handleResetPassword}
        onCreateAccount={handleCreateAccount}
      />
    </div>
  );
}
