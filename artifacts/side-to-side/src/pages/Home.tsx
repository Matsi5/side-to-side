import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  inquiry: z.string().min(10, "Please provide more details"),
});

type ContactForm = z.infer<typeof contactSchema>;

export default function Home() {
  const { toast } = useToast();
  
  const form = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      inquiry: "",
    },
  });

  const onSubmit = (data: ContactForm) => {
    toast({
      title: "Inquiry Sent",
      description: "We will be in touch shortly to discuss your project.",
    });
    form.reset();
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="bg-background min-h-screen text-foreground overflow-hidden selection:bg-primary selection:text-primary-foreground">
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 mix-blend-difference px-6 py-8 flex justify-between items-center text-white">
        <div className="font-serif text-xl tracking-wide uppercase">SIDE TO SIDE</div>
        <div className="flex gap-8 text-sm uppercase tracking-widest hidden md:flex">
          <a href="#about" className="hover:opacity-70 transition-opacity">Studio</a>
          <a href="#services" className="hover:opacity-70 transition-opacity">Services</a>
          <a href="#portfolio" className="hover:opacity-70 transition-opacity">Work</a>
          <a href="#contact" className="hover:opacity-70 transition-opacity">Inquire</a>
        </div>
      </nav>

      {/* 1. Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero.png" 
            alt="Warm atelier living room" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="relative z-10 text-center text-white max-w-4xl px-6"
        >
          <motion.h1 variants={fadeUp} className="text-6xl md:text-8xl font-serif mb-6 leading-tight">
            Thoughtful spaces for living.
          </motion.h1>
          <motion.p variants={fadeUp} className="text-lg md:text-xl font-sans font-light tracking-wide max-w-xl mx-auto opacity-90">
            A boutique interior design studio focused on real materials, natural light, and quiet confidence.
          </motion.p>
        </motion.div>
      </section>

      {/* 2. Philosophy / About */}
      <section id="about" className="py-32 px-6 md:px-16 lg:px-32 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.span variants={fadeUp} className="text-sm font-sans uppercase tracking-widest text-muted-foreground block mb-6">Our Philosophy</motion.span>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-serif mb-8 text-foreground leading-snug">
              We believe a space should feel unhurried.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-lg text-foreground/80 leading-relaxed font-light mb-8">
              At Side to Side, we don't follow fleeting trends. We listen to the architecture, the light, and the people who live there. The result is a curated environment that feels warm, intentional, and entirely yours.
            </motion.p>
            <motion.p variants={fadeUp} className="text-lg text-foreground/80 leading-relaxed font-light">
              From restoring historic townhouses to designing modern ateliers, our approach remains the same: choose materials that age beautifully, prioritize light, and leave room for life to happen.
            </motion.p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="aspect-[3/4] relative"
          >
            <img src="/texture.png" alt="Linen and stone texture" className="w-full h-full object-cover shadow-2xl" />
          </motion.div>
        </div>
      </section>

      {/* 3. Services */}
      <section id="services" className="py-32 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-32">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mb-20 text-center"
          >
            <motion.span variants={fadeUp} className="text-sm font-sans uppercase tracking-widest text-primary-foreground/70 block mb-6">Expertise</motion.span>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-serif max-w-2xl mx-auto leading-snug">
              Curated solutions for distinctive spaces.
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Full-Home Renovation", desc: "A comprehensive approach to transforming your entire residence. From structural modifications to the final layer of styling, we manage every detail to ensure a cohesive vision." },
              { title: "Interior Styling", desc: "For spaces that need a new breath of life without major construction. We curate furniture, art, textiles, and lighting to elevate your existing architecture." },
              { title: "Boutique Commercial", desc: "We design intimate commercial spaces—ateliers, cafes, and creative offices—that prioritize human connection and reflect your brand's unique ethos." }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                viewport={{ once: true, margin: "-100px" }}
                className="border-t border-primary-foreground/20 pt-8"
              >
                <h3 className="text-2xl font-serif mb-4">{service.title}</h3>
                <p className="font-light text-primary-foreground/80 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Selected Works - Portfolio */}
      <section id="portfolio" className="py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-32">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-20 flex flex-col md:flex-row justify-between items-end gap-8"
          >
            <div>
              <span className="text-sm font-sans uppercase tracking-widest text-muted-foreground block mb-4">Selected Work</span>
              <h2 className="text-4xl md:text-5xl font-serif text-foreground">Recent Commissions</h2>
            </div>
            <a href="#contact" className="text-sm uppercase tracking-widest border-b border-foreground pb-1 hover:text-primary hover:border-primary transition-colors inline-block">
              Start a project
            </a>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-x-12 md:gap-y-32">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden mb-6">
                <img src="/portfolio1.png" alt="Sage green dining room" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <h3 className="text-2xl font-serif mb-2 text-foreground">The Oakhaven Residence</h3>
              <p className="text-muted-foreground font-light">Complete Renovation • London</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true, margin: "-100px" }}
              className="group cursor-pointer md:mt-32"
            >
              <div className="aspect-[4/3] overflow-hidden mb-6">
                <img src="/portfolio2.png" alt="Minimalist bedroom" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <h3 className="text-2xl font-serif mb-2 text-foreground">West End Atelier</h3>
              <p className="text-muted-foreground font-light">Interior Styling • New York</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Process */}
      <section className="py-32 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-32">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mb-16"
          >
            <motion.span variants={fadeUp} className="text-sm font-sans uppercase tracking-widest text-muted-foreground block mb-6">Our Approach</motion.span>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-serif text-foreground">
              A deeply collaborative process.
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discovery", desc: "We begin by understanding how you live, what you value, and the architectural context of the space." },
              { step: "02", title: "Concept", desc: "Translating insights into a cohesive visual language—mood boards, material palettes, and spatial planning." },
              { step: "03", title: "Refinement", desc: "Detailed drawings, sourcing of bespoke furnishings, and selecting the perfect textures and finishes." },
              { step: "04", title: "Realization", desc: "Overseeing the installation and styling, ensuring the final result perfectly matches our shared vision." }
            ].map((phase, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                viewport={{ once: true, margin: "-100px" }}
                className="bg-card p-8 shadow-sm border border-card-border hover:shadow-md transition-shadow"
              >
                <div className="text-sm font-sans font-medium text-primary mb-6">{phase.step}</div>
                <h3 className="text-xl font-serif mb-3 text-foreground">{phase.title}</h3>
                <p className="font-light text-muted-foreground text-sm leading-relaxed">{phase.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. The Studio */}
      <section className="py-32 px-6 md:px-16 lg:px-32 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row-reverse gap-16 md:gap-32 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="md:w-1/2"
          >
            <motion.span variants={fadeUp} className="text-sm font-sans uppercase tracking-widest text-muted-foreground block mb-6">The Studio</motion.span>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-serif mb-8 text-foreground leading-snug">
              Where materials meet imagination.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-lg text-foreground/80 leading-relaxed font-light">
              Our process is tactile. We begin every project surrounded by physical materials—feeling the weight of stone, the drape of linen, the warmth of aged timber. We believe that true luxury lies in the quality of the raw materials and the care with which they are assembled.
            </motion.p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="md:w-1/2 aspect-[16/9] md:aspect-[4/5] relative"
          >
            <img src="/behind-scenes.png" alt="Behind the scenes at the studio" className="w-full h-full object-cover shadow-2xl" />
          </motion.div>
        </div>
      </section>

      {/* 7. Contact Section */}
      <section id="contact" className="py-32 bg-primary text-primary-foreground relative overflow-hidden">
        {/* Subtle decorative background element */}
        <div className="absolute -top-64 -right-64 w-[800px] h-[800px] rounded-full border border-primary-foreground/5 opacity-50" />
        <div className="absolute -bottom-64 -left-64 w-[600px] h-[600px] rounded-full border border-primary-foreground/5 opacity-50" />

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-serif mb-8">
              Let's create something beautiful.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-lg font-light opacity-90 max-w-2xl mx-auto mb-16">
              We are currently accepting new commissions for full-home renovations and boutique commercial spaces. Tell us about your vision.
            </motion.p>

            <motion.div variants={fadeUp} className="max-w-md mx-auto text-left bg-primary-foreground/5 p-8 backdrop-blur-sm border border-primary-foreground/10 shadow-xl">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-primary-foreground/80 font-sans uppercase tracking-widest text-xs">Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Jane Doe" className="bg-transparent border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 rounded-none focus-visible:ring-primary-foreground/50 h-12" {...field} />
                        </FormControl>
                        <FormMessage className="text-red-200" />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-primary-foreground/80 font-sans uppercase tracking-widest text-xs">Email</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="jane@example.com" className="bg-transparent border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 rounded-none focus-visible:ring-primary-foreground/50 h-12" {...field} />
                        </FormControl>
                        <FormMessage className="text-red-200" />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="inquiry"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-primary-foreground/80 font-sans uppercase tracking-widest text-xs">Project Details</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell us about your space..." 
                            className="bg-transparent border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 rounded-none min-h-[120px] focus-visible:ring-primary-foreground/50 resize-none" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage className="text-red-200" />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full bg-primary-foreground text-primary hover:bg-white rounded-none h-14 font-sans uppercase tracking-widest text-sm transition-colors mt-4">
                    Submit Inquiry
                  </Button>
                </form>
              </Form>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 md:px-16 lg:px-32 bg-background border-t border-border flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="font-serif text-lg tracking-widest uppercase text-foreground">Side to Side</div>
        <div className="flex gap-8 text-sm font-light text-muted-foreground uppercase tracking-wider">
          <a href="#" className="hover:text-foreground transition-colors">Instagram</a>
          <a href="#" className="hover:text-foreground transition-colors">Pinterest</a>
          <a href="#" className="hover:text-foreground transition-colors">Journal</a>
        </div>
        <div className="text-xs text-muted-foreground font-light tracking-wide">
          © {new Date().getFullYear()} Side to Side Studio. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
