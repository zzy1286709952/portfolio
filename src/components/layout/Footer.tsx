import { Heart } from "lucide-react";

interface FooterProps {
  copyright?: string;
  icp?: string;
  icpLink?: string;
}

export default function Footer({ copyright, icp, icpLink }: FooterProps) {
  return (
    <footer className="mt-auto py-8 text-center text-sm text-current/50">
      <div className="max-w-6xl mx-auto px-4">
        <p className="flex items-center justify-center gap-1">
          Made with <Heart size={14} className="text-coral" fill="currentColor" /> by {copyright || "Ac"}
        </p>
        {icp && (
          <p className="mt-1">
            <a
              href={icpLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              {icp}
            </a>
          </p>
        )}
      </div>
    </footer>
  );
}
