import { UserButton, auth, redirectToSignIn } from '@clerk/nextjs';
import MainNav from '@/components/main-nav';
import StoreSwitcher from '@/components/store-switcher';
import { db } from '@/lib/db';
import ThemeToggle from '@/components/theme-toggle';

const Navbar = async () => {
  const { userId } = auth();

  if (!userId) {
    return redirectToSignIn();
  }

  const stores = await db.store.findMany({
    where: {
      userId,
    },
  });

  return (
    <div className="border-b">
      <div className="flex h-16 items-center px-8">
        <StoreSwitcher items={stores} />
        <MainNav className="ml-4" />
        <div className="ml-auto flex items-center space-x-4">
          <ThemeToggle />
          <UserButton afterSignOutUrl="/" />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
