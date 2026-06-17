"use client";

import { siteConfig } from "@/lib/config";
import { Heart } from "lucide-react";

export default function Footer() {
  const { footer } = siteConfig;

  return (
    <footer className="mt-auto py-8 text-center text-sm text-current/50">
      <div className="max-w-6xl mx-auto px-4">
        <p className="flex items-center justify-center gap-1">
          Made with <Heart size={14} className="text-coral" fill="currentColor" /> by {footer.copyright}
        </p>
        {footer.icp && (
          <p className="mt-1">
            <a
              href={footer.icpLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              {footer.icp}
            </a>
          </p>
        )}
      </div>
    </footer>
  );
}
