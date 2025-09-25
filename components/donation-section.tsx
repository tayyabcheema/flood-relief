import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Mail, QrCode } from "lucide-react"

export function DonationSection() {
  return (
    <section id="donation" className="py-16 px-4 bg-primary/5">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">How to Donate</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your contribution will directly help flood victims with emergency relief, food, clean water, and shelter.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Bank Details */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-primary" />
                Bank Transfer Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Account Number</p>
                <p className="text-lg font-mono font-semibold">1234-5678-0000</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">IBAN</p>
                <p className="text-lg font-mono font-semibold">PK00ABCD123456789</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Account Title</p>
                <p className="text-lg font-semibold">Flood Relief 2025 - Rev9 Solutions</p>
              </div>
            </CardContent>
          </Card>

          {/* QR Code & Contact */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <QrCode className="h-5 w-5 text-primary" />
                Quick Donation
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex justify-center">
                <div className="bg-muted p-4 rounded-lg">
                  <img src="/qr-code-for-donation-payment.jpg" alt="Donation QR Code" className="w-32 h-32" />
                </div>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-2">Scan to donate instantly</p>
                <div className="flex items-center justify-center gap-2 text-primary">
                  <Mail className="h-4 w-4" />
                  <span className="font-semibold">help@floodrelief.pk</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Trust Message */}
        <div className="mt-12 text-center">
          <Card className="bg-primary/10 border-primary/20">
            <CardContent className="pt-6">
              <p className="text-lg font-semibold text-primary mb-2">100% Transparency Guaranteed</p>
              <p className="text-muted-foreground">
                All donations will be used exclusively for flood relief efforts. We will provide regular updates on fund
                utilization and relief activities.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
