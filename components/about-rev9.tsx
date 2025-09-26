"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Code, Heart, Users, ExternalLink } from "lucide-react";

export function AboutRev9() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-balance mb-4 sm:mb-6">
            About Rev9 Solutions
          </h2>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
              <Code className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              Technology with Purpose
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 sm:space-y-6">
            <p className="text-base sm:text-lg leading-relaxed">
              Rev9 Solutions is a forward-thinking software development company
              based in Jhelum, Pakistan. We specialize in creating innovative
              digital solutions that help businesses grow and communities
              thrive.
            </p>

            <p className="text-base sm:text-lg leading-relaxed">
              Beyond technology, we believe in using our skills and platform to
              make a real difference. This campaign is our way of giving back to
              the community and demonstrating that businesses have a
              responsibility to support society in times of need.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-6 sm:mt-8">
              <div className="flex items-start gap-3">
                <Heart className="h-5 w-5 sm:h-6 sm:w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-2 text-sm sm:text-base">
                    Community First
                  </h3>
                  <p className="text-muted-foreground text-sm sm:text-base">
                    We believe in supporting our local community and fellow
                    citizens during challenging times.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Users className="h-5 w-5 sm:h-6 sm:w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-2 text-sm sm:text-base">
                    Social Impact
                  </h3>
                  <p className="text-muted-foreground text-sm sm:text-base">
                    Using our platform and resources to create meaningful change
                    and support those in need.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 sm:pt-6 border-t">
              <Button
                variant="outline"
                className="w-full sm:w-auto bg-transparent text-sm sm:text-base"
                onClick={() =>
                  window.open("https://rev9solutions.com/", "_blank")
                }
              >
                Learn more about Rev9 Solutions
                <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
