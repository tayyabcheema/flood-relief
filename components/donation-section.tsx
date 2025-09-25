import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, Mail, QrCode } from "lucide-react";

export function DonationSection() {
  return (
    <section
      id="donation"
      className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-primary/5"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-balance mb-4">
            How to Donate
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Your contribution will directly help flood victims with emergency
            relief, food, clean water, and shelter.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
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
                <p className="text-sm text-muted-foreground">Bank Name</p>
                <p className="text-base sm:text-lg font-semibold">
                  Standard Chartered
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">IBAN</p>
                <p className="text-sm sm:text-base lg:text-lg font-mono font-semibold break-all">
                  PK88SCBL0000001003064701
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Account Title</p>
                <p className="text-base sm:text-lg font-semibold">
                  Syed Muhammad Asad
                </p>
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
            <CardContent className="space-y-4 sm:space-y-6">
              <div className="flex justify-center">
                <div className="bg-muted p-3 sm:p-4 rounded-lg">
                  <img
                    src="/qr_code.jpg"
                    alt="Donation QR Code"
                    className="w-24 h-24 sm:w-32 sm:h-32"
                  />
                </div>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-2">
                  Scan to donate instantly
                </p>
                <div className="flex items-center justify-center gap-2 text-primary">
                  <Mail className="h-4 w-4" />
                  <span className="font-semibold text-sm sm:text-base break-all">
                    contact@rev9solutions.com
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Trust Message */}
        <div className="mt-8 sm:mt-12 text-center">
          <Card className="bg-primary/10 border-primary/20">
            <CardContent className="pt-4 sm:pt-6 px-4 sm:px-6">
              <p className="text-base sm:text-lg font-semibold text-primary mb-2">
                100% Transparency Guaranteed
              </p>
              <p className="text-sm sm:text-base text-muted-foreground">
                All donations will be used exclusively for flood relief efforts.
                We will provide regular updates on fund utilization and relief
                activities.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
