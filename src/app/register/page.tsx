'use client';

import { useRouter } from 'next/navigation';
import { SignInPage, type Testimonial } from '@/components/ui/sign-in';

const heroImage =
  'https://images.unsplash.com/photo-1472653431158-6364773b2a56?auto=format&fit=crop&w=1600&q=80';

const testimonials: Testimonial[] = [
  {
    avatarSrc: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80',
    name: 'Nilesh Pai',
    handle: '@stagecraft',
    text: 'Our troupe onboarded in minutes and immediately started tapping into new gigs.',
  },
  {
    avatarSrc: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    name: 'Anjali Menon',
    handle: '@goaweddings',
    text: 'Love how fast we can shortlist performers and publish events.',
  },
];

export default function RegisterPage() {
  const router = useRouter();

  const handleSignUp = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await new Promise((resolve) => setTimeout(resolve, 800));
    router.push('/profile');
  };

  const handleGoogleSignIn = () => {
    alert('Create account with Google coming soon.');
  };

  const handleResetPassword = () => {
    router.push('/forgot-password');
  };

  const handleCreateAccount = () => {
    alert('Fill in your email and password to create an account.');
  };

  return (
    <div className="bg-[#050505] text-white">
      <SignInPage
        title={<span className="font-light tracking-tight">Join the Konkanishow network</span>}
        description="Publish shows, discover artists, and collaborate with verified organizers around the globe."
        heroImageSrc={heroImage}
        testimonials={testimonials}
        onSignIn={handleSignUp}
        onGoogleSignIn={handleGoogleSignIn}
        onResetPassword={handleResetPassword}
        onCreateAccount={handleCreateAccount}
      />
    </div>
  );
}



