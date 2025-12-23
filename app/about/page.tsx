import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* About Hero Section */}
        <section className="w-full py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-6">Our Training Programs</h1>
              <p className="text-lg text-muted-foreground mb-12">
                Comprehensive courses designed to take you from beginner to professional in data analytics and data
                science.
              </p>
            </div>
          </div>
        </section>

        {/* Training Programs Section */}
        <section className="w-full py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Data Analytics Program */}
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-2xl text-primary">Data Analytics with Microsoft Power BI</CardTitle>
                  <CardDescription className="text-base">
                    Master the complete data analytics workflow with industry-standard tools
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">What You'll Learn:</h4>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• Data cleaning with Power Query</li>
                      <li>• Data modeling techniques</li>
                      <li>• Advanced data analysis methods</li>
                      <li>• Professional data visualization</li>
                      <li>• Insightful report generation</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Program Features:</h4>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• Suitable for beginners & professionals</li>
                      <li>• Hands-on projects with real datasets</li>
                      <li>• Live mentorship support</li>
                      <li>• Industry-recognized certification</li>
                    </ul>
                  </div>

                  <Button className="w-full bg-primary hover:bg-primary/90">Enroll in Power BI Course</Button>
                </CardContent>
              </Card>

              {/* Data Science Program */}
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-2xl text-secondary">Data Science using Python</CardTitle>
                  <CardDescription className="text-base">
                    Build predictive models and analyze real-world datasets with Python
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Python Libraries Covered:</h4>
                    <div className="grid grid-cols-2 gap-2 text-muted-foreground">
                      <span>• NumPy</span>
                      <span>• Pandas</span>
                      <span>• Matplotlib</span>
                      <span>• Scikit-learn</span>
                      <span>• Seaborn</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Program Highlights:</h4>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• Build prediction models from scratch</li>
                      <li>• Analyze real-world datasets</li>
                      <li>• Final capstone project</li>
                      <li>• Portfolio development support</li>
                      <li>• Career guidance and placement assistance</li>
                    </ul>
                  </div>

                  <Button className="w-full bg-secondary hover:bg-secondary/90">Enroll in Python Course</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-16 bg-muted">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">Start Your Data Journey Today</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Choose the program that fits your career goals and start building the skills that employers are looking
              for.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                View All Programs
              </Button>
              <Button size="lg" variant="outline">
                Schedule a Consultation
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
