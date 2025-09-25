import { Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <Heart className="h-5 w-5 text-red-400" />
            <span className="text-lg font-semibold">Flood Relief 2025 Pakistan</span>
          </div>

          <p className="text-primary-foreground/90">
            © 2025 Rev9 Solutions – Flood Relief Pakistan. All Rights Reserved.
          </p>

          <p className="text-sm text-primary-foreground/70">
            This initiative is proudly organized by Rev9 Solutions, Jhelum, Pakistan.
          </p>

          <div className="pt-4 border-t border-primary-foreground/20">
            <p className="text-sm text-primary-foreground/80">
              Together, we can make a difference. Every donation counts.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
