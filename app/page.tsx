import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TAge } from "@/components/TAge"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-20 md:py-32">
          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col items-start text-left">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
                Unlock Your Potential with <span className="text-primary">Data Mastery</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">
                Join TAGE IT to master Microsoft Power BI and Data Science. Our expert-led online training is designed to make you job-ready in just a few weeks.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="https://wa.me/2348061376225?text=Hello%20TAGE%20IT!%20I%20want%20to%20start%20learning%20data%20analytics%20and%20data%20science.%20Please%20help%20me%20get%20started%20with%20your%20courses." target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto shadow-lg transform hover:scale-105 transition-transform duration-300">
                    Start Learning Today
                  </Button>
                </a>
                <Button size="lg" variant="outline" asChild className="w-full sm:w-auto transform hover:scale-105 transition-transform duration-300">
                  <Link href="/about">Learn More</Link>
                </Button>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <TAge />
            </div>
          </div>
        </section>

        {/* Why Choose TAGE IT Section */}
        <section className="w-full py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-12">Why Choose TAGE IT?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-primary">Gateway to Mastery</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    TAGE IT is your gateway to mastering data analytics and data science with industry-relevant
                    curriculum curated by professionals.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-primary">Flexible Learning</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Enjoy flexible, self-paced learning with live mentorship support that fits your schedule and
                    learning style.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-primary">Industry-Relevant</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Learn with curriculum designed by industry professionals to ensure you gain practical, job-ready
                    skills.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="contact" className="w-full py-16 bg-muted">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">Ready to Transform Your Career?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of students who have successfully transitioned into data analytics and data science careers
              with TAGE IT.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/2348061376225?text=Hello%20TAGE%20IT!%20I'm%20ready%20to%20transform%20my%20career%20with%20your%20data%20analytics%20training.%20Please%20provide%20me%20with%20course%20details%20and%20enrollment%20information."
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  className="bg-secondary hover:bg-secondary/90 text-secondary-foreground w-full sm:w-auto"
                >
                  Get Started Now
                </Button>
              </a>
              <a
                href="https://wa.me/2348061376225?text=Hi%20TAGE%20IT!%20I%20have%20questions%20about%20your%20courses.%20Can%20you%20help%20me%20choose%20the%20right%20program%20for%20my%20goals?"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                  Ask Questions
                </Button>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
