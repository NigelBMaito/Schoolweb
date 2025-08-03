import { UserButton } from "@clerk/nextjs";
import { currentUser } from "@clerk/nextjs/server"; // Correct import
import { redirect } from "next/navigation";
import Menu from "@/components/Menu";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import Link from "next/link";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await currentUser();

  // Redirect unauthenticated users
  if (!user) {
    redirect("/sign-in");
  }

  // Extract needed user data
  const userData = {
    firstName: user.firstName,
    lastName: user.lastName,
    role: user.publicMetadata?.role as string || "user"
  };

  return (
    <div className="h-screen flex">
      {/* LEFT SIDEBAR */}
      <div className="w-[14%] md:w-[8%] lg:w-[16%] xl:w-[14%] p-4 bg-white border-r">
        <Link
          href="/"
          className="flex items-center justify-center lg:justify-start gap-2 mb-8"
        >
          <Image 
            src="/logo.png" 
            alt="logo" 
            width={32} 
            height={32}
            className="rounded-full"
          />
          <span className="hidden lg:block font-bold">SchooLama</span>
        </Link>
        
        <Menu />
        
        <div className="absolute bottom-4 left-4">
          <UserButton afterSignOutUrl="/" />
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="w-[86%] md:w-[92%] lg:w-[84%] xl:w-[86%] bg-[#F7F8FA] overflow-auto flex flex-col">
        <Navbar user={userData} />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}