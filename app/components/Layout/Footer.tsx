import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-foreground text-background pt-4 pb-4  max-w-8xl text-center z-50 max-w-8xl mx-auto px-2 sm:px-8 ">
      <div className="w-full mx-auto flex flex-col md:flex-row-reverse justify-between items-center">
        {/*Copyright*/}
        <div>
          <div className="text-xs sm:text-sm flex-col sm:flex-row flex">
            <p>
              &copy; {new Date().getFullYear()} Lewis Scrimgeour. All rights
              reserved.
            </p>
            <p>
              {" · "}
              <Link
                href="/holiday-let-websites"
                className="text-background/80 hover:text-background underline-offset-4 hover:underline transition-colors duration-500"
              >
                Holiday let websites
              </Link>
              {" · "}
              <Link
                href="/privacy"
                className="text-background/80 hover:text-background underline-offset-4 hover:underline transition-colors duration-500"
              >
                Privacy
              </Link>
              {" · "}
              <Link
                href="/terms"
                className="text-background/80 hover:text-background underline-offset-4 hover:underline transition-colors duration-500"
              >
                Terms
              </Link>
              {" · "}
            </p>
          </div>
        </div>
        {/* Social Links */}
        <div className="flex justify-center gap-6 mt-8 md:mt-0">
          <a
            href="https://github.com/lpscrim"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Lewis Scrimgeour on GitHub"
            className="hover:text-background text-background/80 transition-colors duration-500"
          >
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.184 6.839 9.504.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.004.07 1.532 1.032 1.532 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.339-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.025A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.295 2.748-1.025 2.748-1.025.546 1.378.202 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.847-2.338 4.695-4.566 4.944.359.309.678.919.678 1.852 0 1.336-.012 2.417-.012 2.747 0 .267.18.579.688.481C19.138 20.203 22 16.447 22 12.021 22 6.484 17.523 2 12 2z" />
            </svg>
          </a>
          <a
            href="https://daydreamteam.co.uk"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Photography portfolio — Daydreamteam"
            className="hover:text-background text-background/80 transition-colors duration-500"
          >
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 9c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm0 4c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" />
              <path d="M20 4h-3.17L15 2H9L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V6h4.05l1.83-2h4.24l1.83 2H20v12z" />
              <circle
                cx="12"
                cy="12"
                r="4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/in/lewisscrimgeour/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Lewis Scrimgeour on LinkedIn"
            className="hover:text-background text-background/80 transition-colors duration-500"
          >
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm13.5 11.268h-3v-5.604c0-1.337-.025-3.063-1.868-3.063-1.868 0-2.154 1.459-2.154 2.967v5.7h-3v-10h2.881v1.367h.041c.401-.761 1.379-1.563 2.841-1.563 3.039 0 3.6 2.001 3.6 4.601v5.595z" />
            </svg>
          </a>
          <Link
            href="/#contact"
            aria-label="Contact Lewis Scrimgeour by email"
            className="hover:text-background text-background/80 transition-colors duration-500"
          >
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 2v.01L12 13 4 6.01V6h16zm0 12H4V8.99l8 6.99 8-6.99V18z" />
            </svg>
          </Link>
        </div>
      </div>
    </footer>
  );
}
