import FolderWindow from "@/components/FolderWindow";
import SoundToggle from "@/components/SoundToggle";
import ThemeToggle from "@/components/ThemeToggle";

// Wraps every page in this folder: About, Work and Contact.
// "(window)" is in parentheses so it isn't part of the web address.
export default function WindowLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="absolute left-2.5 top-2 flex text-icon">
        <ThemeToggle />
        <SoundToggle />
      </div>
      <FolderWindow>{children}</FolderWindow>
    </>
  );
}
