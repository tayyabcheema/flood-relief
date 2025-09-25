"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, MapPin } from "lucide-react";

export function ContactSection() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-balance mb-4">
            Get in Touch
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Have questions about the relief efforts or want to get involved?
            We'd love to hear from you.
          </p>
        </div>

        <div className="flex justify-center">
          {/* Contact Information */}
          <Card className="shadow-lg max-w-sm sm:max-w-md w-full">
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 sm:space-y-6">
              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 sm:h-5 sm:w-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-sm sm:text-base">Email</h3>
                  <p className="text-muted-foreground text-sm sm:text-base break-all">
                    help@floodrelief.pk
                  </p>
                  <p className="text-muted-foreground text-sm sm:text-base break-all">
                    info@rev9solutions.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-sm sm:text-base">Phone</h3>
                  <p className="text-muted-foreground text-sm sm:text-base">
                    +92 XXX XXXXXXX
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-sm sm:text-base">
                    Location
                  </h3>
                  <p className="text-muted-foreground text-sm sm:text-base">
                    Jhelum, Pakistan
                  </p>
                </div>
              </div>

              <div className="pt-4 sm:pt-6 border-t">
                <h3 className="font-semibold mb-2 text-sm sm:text-base">
                  Emergency Relief Hotline
                </h3>
                <p className="text-muted-foreground text-sm sm:text-base">
                  For urgent relief requests or emergency situations, please
                  contact us immediately.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
