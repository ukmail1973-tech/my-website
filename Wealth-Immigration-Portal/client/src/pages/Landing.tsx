import { useJobs } from "@/hooks/use-jobs";
import { useSocialMedia } from "@/hooks/use-social-media";
import { JobCard } from "@/components/JobCard";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Loader2, Globe, Users, CheckCircle, ArrowRight, Facebook, Instagram, Twitter } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Landing() {
  const { data: jobs, isLoading, error } = useJobs();
  const { data: socialLinks } = useSocialMedia();

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-primary/5 -skew-x-12 translate-x-20" />
        <div className="absolute bottom-0 left-0 -z-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 text-accent-foreground text-sm font-semibold mb-6 border border-accent/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                Hiring Now: International Opportunities
              </div>
              <h1 className="text-5xl lg:text-7xl font-display font-bold text-primary mb-6 leading-tight">
                Global Career <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-yellow-600">
                  Opportunities
                </span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 max-w-xl leading-relaxed">
                Wealth Consultancy & Immigration Service LLC connects talented individuals with prestigious employers worldwide. Your journey to international success starts here.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-12 shadow-xl shadow-primary/20">
                  <a href="#jobs">View Open Positions</a>
                </Button>
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/5 rounded-full px-8 h-12">
                  <a href="#contact">Contact Us</a>
                </Button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              {/* Abstract image representation for business/travel */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] group">
                {/* Unsplash image: Modern Architecture / Business */}
                {/* skyscraper cityscape business */}
                <img 
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80" 
                  alt="Global Business Center"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                  <div className="text-white">
                    <p className="font-bold text-lg">Sharja Free Zone</p>
                    <p className="text-sm opacity-80">Our Headquarters</p>
                  </div>
                </div>
              </div>
              
              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100 max-w-xs hidden md:block">
                <div className="flex items-center gap-4 mb-2">
                  <div className="bg-green-100 p-2 rounded-lg text-green-600">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold text-primary text-lg">98% Success</p>
                    <p className="text-sm text-gray-500">Visa Processing</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services/About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">Why Choose Wealth Consultancy?</h2>
            <p className="text-gray-600">
              We provide comprehensive immigration and recruitment services with a focus on transparency, efficiency, and reliability.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Globe className="w-8 h-8 text-white" />,
                title: "Global Reach",
                desc: "Connecting you with employers across UK, Europe, Canada, and UAE."
              },
              {
                icon: <Users className="w-8 h-8 text-white" />,
                title: "Expert Guidance",
                desc: "Professional consultants to guide you through visa and immigration processes."
              },
              {
                icon: <CheckCircle className="w-8 h-8 text-white" />,
                title: "Proven Track Record",
                desc: "Thousands of successful placements and happy clients worldwide."
              }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="p-8 rounded-2xl bg-gray-50 hover:bg-white border border-gray-100 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center mb-6 shadow-lg shadow-primary/20">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold font-display text-primary mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Jobs Section */}
      <section id="jobs" className="py-24 bg-gray-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <span className="text-accent font-bold tracking-wider uppercase text-sm">Opportunities</span>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mt-2">Latest Job Openings</h2>
            </div>
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white transition-colors">
              View All Positions <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="w-10 h-10 animate-spin text-primary" />
            </div>
          ) : error ? (
            <div className="text-center py-20 bg-white rounded-xl border border-red-100">
              <p className="text-red-500 font-medium">Unable to load jobs at this time.</p>
              <Button onClick={() => window.location.reload()} variant="link" className="mt-2 text-primary">
                Try Again
              </Button>
            </div>
          ) : jobs?.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-200">
              <Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No job openings currently available.</p>
              <p className="text-sm text-gray-400">Please check back soon.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {jobs?.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Social Media Section */}
      <section id="social" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">Follow Us</h2>
            <p className="text-gray-600">
              Stay updated with our latest opportunities and company news
            </p>
          </div>

          <div className="flex justify-center gap-8 flex-wrap">
            {socialLinks && socialLinks.length > 0 ? (
              socialLinks.map((social) => {
                const Icon = social.platform === 'facebook' ? Facebook : 
                           social.platform === 'instagram' ? Instagram :
                           social.platform === 'x' ? Twitter : Globe;
                
                return (
                  <motion.a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.1 }}
                    className="w-16 h-16 rounded-full bg-white border-2 border-primary text-primary hover:bg-primary hover:text-white flex items-center justify-center transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    <Icon className="w-6 h-6" />
                  </motion.a>
                );
              })
            ) : (
              <p className="text-gray-500">Social media links coming soon...</p>
            )}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-primary rounded-3xl overflow-hidden shadow-2xl">
            <div className="grid lg:grid-cols-2">
              <div className="p-12 lg:p-16 text-white space-y-8">
                <div>
                  <h2 className="text-3xl font-display font-bold mb-4">Start Your Journey Today</h2>
                  <p className="text-primary-foreground/80 text-lg">
                    Contact us for a free consultation. Our experts are ready to help you achieve your career goals abroad.
                  </p>
                </div>
                
                <div className="space-y-6 pt-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                      <Globe className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Headquarters</p>
                      <p className="font-medium">Sharja Free Zone, UAE</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                      <Users className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Consultation</p>
                      <p className="font-medium">Direct WhatsApp Support</p>
                    </div>
                  </div>
                </div>

                <Button size="lg" className="w-full sm:w-auto bg-accent text-primary hover:bg-accent/90 font-bold mt-4">
                  <a href="https://wa.me/447342386377" target="_blank" rel="noreferrer">
                    Chat on WhatsApp
                  </a>
                </Button>
              </div>
              
              <div className="relative h-64 lg:h-auto">
                 {/* Unsplash image: Customer Service / Handshake */}
                 {/* handshake meeting business */}
                <img 
                  src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80" 
                  alt="Consultation" 
                  className="absolute inset-0 w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
