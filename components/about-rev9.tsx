import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Code, Heart, Users, ExternalLink } from "lucide-react"

export function AboutRev9() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-6">About Rev9 Solutions</h2>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Code className="h-6 w-6 text-primary" />
              Technology with Purpose
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-lg leading-relaxed">
              Rev9 Solutions is a forward-thinking software development company based in Jhelum, Pakistan. We specialize
              in creating innovative digital solutions that help businesses grow and communities thrive.
            </p>

            <p className="text-lg leading-relaxed">
              Beyond technology, we believe in using our skills and platform to make a real difference. This campaign is
              our way of giving back to the community and demonstrating that businesses have a responsibility to support
              society in times of need.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="flex items-start gap-3">
                <Heart className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-2">Community First</h3>
                  <p className="text-muted-foreground">
                    We believe in supporting our local community and fellow citizens during challenging times.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Users className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-2">Social Impact</h3>
                  <p className="text-muted-foreground">
                    Using our platform and resources to create meaningful change and support those in need.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t">
              <Button variant="outline" className="w-full md:w-auto bg-transparent">
                Learn more about Rev9 Solutions
                <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
