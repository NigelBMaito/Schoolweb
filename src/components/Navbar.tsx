import Image from "next/image";

interface UserData {
  firstName: string | null;
  lastName: string | null;
  role: string;
}

export default function Navbar({ user }: { user: UserData }) {
  return (
    <div className="flex items-center justify-between p-4">
      {/* SEARCH BAR */}
      <div className="hidden md:flex items-center gap-2 text-xs rounded-full ring-[1.5px] ring-gray-300 px-2">
        <Image src="/search.png" alt="" width={14} height={14} />
        <input
          type="text"
          placeholder="Search..."
          className="w-[200px] p-2 bg-transparent outline-none"
        />
      </div>
      
      {/* ICONS AND USER */}
      <div className="flex items-center gap-6 justify-end w-full">
        {/* ... other icons ... */}
        
        <div className="flex flex-col">
          <span className="text-xs leading-3 font-medium">
            {user.firstName} {user.lastName}
          </span>
          <span className="text-[10px] text-gray-500 text-right">
            {user.role}
          </span>
        </div>
      </div>
    </div>
  );
}