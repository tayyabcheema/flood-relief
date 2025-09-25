import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-3 sm:space-y-4">
          <div className="flex items-center justify-center gap-2">
            <Heart className="h-4 w-4 sm:h-5 sm:w-5 text-red-400" />
            <span className="text-base sm:text-lg font-semibold">
              Flood Relief 2025 Pakistan
            </span>
          </div>

          <p className="text-sm sm:text-base text-primary-foreground/90">
            © 2025 Rev9 Solutions – Flood Relief Pakistan. All Rights Reserved.
          </p>

          <p className="text-xs sm:text-sm text-primary-foreground/70">
            This initiative is proudly organized by Rev9 Solutions, Jhelum,
            Pakistan.
          </p>

          <div className="pt-3 sm:pt-4 border-t border-primary-foreground/20">
            <p className="text-xs sm:text-sm text-primary-foreground/80">
              Together, we can make a difference. Every donation counts.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
