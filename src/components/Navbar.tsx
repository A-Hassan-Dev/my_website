import { FloatingDock } from "./ui/floating-dock";
import {
  IconBrandGithub,
  IconHome,
  IconTerminal2,
  IconUser,
  IconBriefcase,
  IconMail,
  IconBrandLinkedin,
  IconBrandWhatsapp,
  IconBrandFacebook,
  IconDownload,
} from "@tabler/icons-react";
import { useEffect } from "react";

function Navbar() {
  const links = [
    { title: "Home", icon: <IconHome />, href: "#home" },
    { title: "About", icon: <IconUser />, href: "#about" },
    { title: "Projects", icon: <IconTerminal2 />, href: "#projects" },
    { title: "Experiences", icon: <IconBriefcase />, href: "#experiences" },
    { title: "Contact", icon: <IconMail />, href: "#contact" },
    {
      title: "LinkedIn",
      icon: <IconBrandLinkedin />,
      href: "https://www.linkedin.com/in/ahmedhassan-x",
    },
    {
      title: "WhatsApp",
      icon: <IconBrandWhatsapp />,
      href: "https://wa.me/201016058253",
    },
    {
      title: "Facebook",
      icon: <IconBrandFacebook />,
      href: "https://www.facebook.com/ahmed.hassan.976056",
    },
    {
      title: "GitHub",
      icon: <IconBrandGithub />,
      href: "https://github.com/A-Hassan-Dev",
    },
    {
      title: "Download CV",
      icon: <IconDownload />,
      href: "https://drive.google.com/file/d/1BCcLMOcgxJTHZT30a-_R-Z3SNwWNlQyV/view?usp=sharing",
    },
  ];


  const updatedLinks = links.map((link) => {
    const isExternal = link.href.startsWith("http") || link.href.endsWith(".pdf");
    return {
      ...link,
      href: isExternal
        ? `about:blank?url=${encodeURIComponent(link.href)}`
        : link.href,
    };
  });

  useEffect(() => {
    const handleLinkClick = (e: Event) => {
      if (!(e.target instanceof Element)) return;
      const anchor = e.target.closest("a");
      if (!anchor) return;

      if (anchor.href.includes("about:blank?url=")) {
        e.preventDefault();
        try {
          const realUrl = decodeURIComponent(anchor.href.split("url=")[1]);
          window.open(realUrl, "_blank", "noopener,noreferrer");
        } catch (error) {
          console.error("Error opening link:", error);
        }
      }
    };

    document.addEventListener("click", handleLinkClick);
    return () => document.removeEventListener("click", handleLinkClick);
  }, []);

  return (
    <div className="fixed inset-x-0 z-30 w-full">
      <FloatingDock mobileClassName="translate-y-5" items={updatedLinks} />
    </div>
  );
}

export default Navbar;
