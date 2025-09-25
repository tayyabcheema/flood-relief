import { Card, CardContent } from "@/components/ui/card";

export function AboutInitiative() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-balance mb-4 sm:mb-6">
            About the Initiative
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-4 sm:mb-6">
              The devastating floods of 2025 have affected millions of families
              across Pakistan, leaving countless people without homes, clean
              water, and basic necessities. In these challenging times,
              immediate action is crucial to save lives and provide relief to
              those in desperate need.
            </p>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-4 sm:mb-6">
              We are a software development company based in Jhelum, Pakistan,
              and we have launched this campaign to support our fellow citizens
              in need. Rev9 Solutions believes in using our platform and
              resources to make a meaningful difference in our community during
              this crisis.
            </p>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Every donation, no matter the size, contributes directly to
              providing emergency relief, clean water, food supplies, and
              temporary shelter to flood victims across the affected regions.
            </p>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-0">
              <img
                src="/flood1.webp"
                alt="Flood relief efforts"
                className="w-full h-48 sm:h-56 lg:h-64 object-cover"
              />
            </CardContent>
          </Card>

          <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-0">
              <img
                src="/flood2.webp"
                alt="Flood affected areas"
                className="w-full h-48 sm:h-56 lg:h-64 object-cover"
              />
            </CardContent>
          </Card>

          <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 sm:col-span-2 lg:col-span-1">
            <CardContent className="p-0">
              <img
                src="/volunteers-helping-flood-victims-in-pakistan-emerg.jpg"
                alt="Community support"
                className="w-full h-48 sm:h-56 lg:h-64 object-cover"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
