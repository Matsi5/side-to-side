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

function Eyebrow({ children, tone = "default" }: { children: React.ReactNode; tone?: "default" | "light" }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className={`h-px w-8 ${tone === "light" ? "bg-primary-foreground/50" : "bg-gold"}`} />
      <span className={`text-xs font-sans uppercase tracking-[0.25em] ${tone === "light" ? "text-primary-foreground/70" : "text-gold"}`}>
        {children}
      </span>
    </div>
  );
}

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
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  return (
    <div className="bg-background min-h-screen text-foreground overflow-hidden selection:bg-gold selection:text-gold-foreground">

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 mix-blend-difference px-6 md:px-12 py-7 flex justify-between items-center text-white">
        <a href="#top" className="font-serif text-xl tracking-[0.2em] uppercase">Side to Side</a>
        <div className="gap-10 text-xs uppercase tracking-[0.2em] hidden md:flex">
          <a href="#about" className="hover:opacity-60 transition-opacity duration-200">Studio</a>
          <a href="#services" className="hover:opacity-60 transition-opacity duration-200">Services</a>
          <a href="#portfolio" className="hover:opacity-60 transition-opacity duration-200">Work</a>
          <a href="#contact" className="hover:opacity-60 transition-opacity duration-200">Inquire</a>
        </div>
      </nav>

      {/* 1. Hero Section */}
      <section id="top" className="relative h-[100svh] w-full flex items-end pb-20 md:pb-28">
        <div className="absolute inset-0 z-0">
          <img
            src="/hero.png"
            alt="Warm atelier living room bathed in natural light"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-black/25" />
        </div>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="relative z-10 text-white w-full max-w-7xl mx-auto px-6 md:px-12"
        >
          <motion.div variants={fadeUp}>
            <Eyebrow tone="light">Interior Design Studio</Eyebrow>
          </motion.div>
          <motion.h1
            variants={fadeUp}
            className="font-serif font-light leading-[0.95] tracking-[-0.02em] text-[clamp(2.75rem,8vw,7.5rem)] max-w-5xl"
          >
            Thoughtful spaces<br />for living.
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="text-base md:text-xl font-sans font-light tracking-wide max-w-xl mt-8 text-white/85"
          >
            A boutique interior design studio focused on real materials, natural light, and quiet confidence.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-10">
            <a
              href="#contact"
              className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.25em] border-b border-white/60 pb-1.5 hover:border-white transition-colors duration-200 cursor-pointer"
            >
              Start a project
              <span aria-hidden="true">&rarr;</span>
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* 2. Philosophy / About */}
      <section id="about" className="py-24 md:py-36 px-6 md:px-16 lg:px-32 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-28 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeUp}><Eyebrow>Our Philosophy</Eyebrow></motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-serif font-light mb-8 text-foreground leading-[1.1] tracking-[-0.01em]">
              We believe a space should feel unhurried.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base md:text-lg text-foreground/75 leading-relaxed font-light mb-6">
              At Side to Side, we don't follow fleeting trends. We listen to the architecture, the light, and the people who live there. The result is a curated environment that feels warm, intentional, and entirely yours.
            </motion.p>
            <motion.p variants={fadeUp} className="text-base md:text-lg text-foreground/75 leading-relaxed font-light">
              From restoring historic townhouses to designing modern ateliers, our approach remains the same: choose materials that age beautifully, prioritize light, and leave room for life to happen.
            </motion.p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" as const }}
            viewport={{ once: true, margin: "-100px" }}
            className="aspect-[3/4] relative"
          >
            <img src="/texture.png" alt="Detail of linen and stone textures" className="w-full h-full object-cover shadow-xl" loading="lazy" />
          </motion.div>
        </div>
      </section>

      {/* 3. Services */}
      <section id="services" className="py-24 md:py-36 bg-accent">
        <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-32">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mb-16 md:mb-20 max-w-2xl"
          >
            <motion.div variants={fadeUp}><Eyebrow>Expertise</Eyebrow></motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-serif font-light leading-[1.1] tracking-[-0.01em] text-foreground">
              Curated solutions for distinctive spaces.
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-12">
            {[
              { num: "01", title: "Full-Home Renovation", desc: "A comprehensive approach to transforming your entire residence. From structural modifications to the final layer of styling, we manage every detail to ensure a cohesive vision." },
              { num: "02", title: "Interior Styling", desc: "For spaces that need a new breath of life without major construction. We curate furniture, art, textiles, and lighting to elevate your existing architecture." },
              { num: "03", title: "Boutique Commercial", desc: "We design intimate commercial spaces—ateliers, cafes, and creative offices—that prioritize human connection and reflect your brand's unique ethos." }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                viewport={{ once: true, margin: "-100px" }}
                className="border-t border-foreground/15 pt-8"
              >
                <div className="font-serif text-2xl text-gold mb-5">{service.num}</div>
                <h3 className="text-xl md:text-2xl font-serif font-normal mb-4 text-foreground">{service.title}</h3>
                <p className="font-light text-foreground/70 leading-relaxed text-sm md:text-base">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Selected Works - Portfolio */}
      <section id="portfolio" className="py-24 md:py-36 bg-secondary/5 relative overflow-hidden">
        <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-gold/5 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-40 -right-24 w-[420px] h-[420px] rounded-full bg-secondary/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-32 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="mb-14 md:mb-20 flex flex-col md:flex-row justify-between items-start md:items-end gap-8"
          >
            <div>
              <motion.div variants={fadeUp}><Eyebrow>Selected Work</Eyebrow></motion.div>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-6xl font-serif font-light text-foreground tracking-[-0.02em] leading-[1.05]">
                Recent <span className="italic text-gold">commissions</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="mt-5 text-base md:text-lg font-light text-foreground/70 max-w-md">
                A handful of spaces we've shaped—each one a study in light, material, and the way people truly live.
              </motion.p>
            </div>
            <motion.a
              variants={fadeUp}
              href="#contact"
              className="group/cta text-xs uppercase tracking-[0.25em] text-gold inline-flex items-center gap-2 border-b border-gold pb-1.5 hover:opacity-70 transition-opacity duration-200 cursor-pointer shrink-0"
            >
              Start a project
              <span aria-hidden="true" className="transition-transform duration-300 group-hover/cta:translate-x-1">&rarr;</span>
            </motion.a>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-6 md:gap-8">
            {[
              { img: "/portfolio1.png", alt: "Sage green dining room with natural light", num: "01", title: "The Oakhaven Residence", tag: "Full Renovation", location: "London", year: "2025", span: "md:col-span-4", ratio: "aspect-[16/10]" },
              { img: "/portfolio3.png", alt: "Bright modern kitchen with oak cabinetry and marble island", num: "02", title: "Marylebone Kitchen", tag: "Renovation", location: "London", year: "2025", span: "md:col-span-2", ratio: "aspect-[4/5]" },
              { img: "/portfolio4.png", alt: "Sunlit reading nook with linen armchair and plants", num: "03", title: "The Garden Study", tag: "Styling", location: "Cotswolds", year: "2024", span: "md:col-span-2", ratio: "aspect-[4/5]" },
              { img: "/portfolio2.png", alt: "Minimalist bedroom with warm timber accents", num: "04", title: "West End Atelier", tag: "Interior Styling", location: "New York", year: "2024", span: "md:col-span-4", ratio: "aspect-[16/10]" },
            ].map((p, i) => (
              <motion.a
                key={i}
                href="#contact"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: (i % 2) * 0.1 }}
                viewport={{ once: true, margin: "-80px" }}
                className={`group cursor-pointer block ${p.span}`}
              >
                <div className={`${p.ratio} overflow-hidden relative shadow-sm group-hover:shadow-xl transition-shadow duration-500`}>
                  <img src={p.img} alt={p.alt} className="w-full h-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/25 to-transparent" />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-500" />

                  <span className="absolute top-4 left-4 font-serif text-sm text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.6)]">{p.num}</span>
                  <span className="absolute top-4 right-4 text-[10px] uppercase tracking-[0.2em] text-foreground bg-background/90 backdrop-blur-sm px-3 py-1.5 opacity-0 group-hover:opacity-100 -translate-y-1 group-hover:translate-y-0 transition-all duration-400">
                    {p.tag}
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5 md:p-7 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <h3 className="text-xl md:text-2xl font-serif font-normal text-white mb-1">{p.title}</h3>
                        <p className="text-white/75 font-light text-xs md:text-sm uppercase tracking-[0.15em]">{p.location} &middot; {p.year}</p>
                      </div>
                      <span className="text-white text-xs uppercase tracking-[0.2em] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-500 hidden md:inline-flex items-center gap-1.5">
                        View &rarr;
                      </span>
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Process */}
      <section className="py-24 md:py-36 bg-muted/40">
        <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-32">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mb-14 md:mb-16 max-w-2xl"
          >
            <motion.div variants={fadeUp}><Eyebrow>Our Approach</Eyebrow></motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-serif font-light text-foreground leading-[1.1] tracking-[-0.01em]">
              A deeply collaborative process.
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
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
                transition={{ duration: 0.6, delay: i * 0.12 }}
                viewport={{ once: true, margin: "-100px" }}
                className="bg-card p-8 shadow-sm border border-card-border hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="font-serif text-3xl text-gold mb-6">{phase.step}</div>
                <h3 className="text-lg md:text-xl font-serif font-normal mb-3 text-foreground">{phase.title}</h3>
                <p className="font-light text-muted-foreground text-sm leading-relaxed">{phase.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. The Studio */}
      <section className="py-24 md:py-36 px-6 md:px-16 lg:px-32 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row-reverse gap-16 md:gap-28 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="md:w-1/2"
          >
            <motion.div variants={fadeUp}><Eyebrow>The Studio</Eyebrow></motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-serif font-light mb-8 text-foreground leading-[1.1] tracking-[-0.01em]">
              Where materials meet imagination.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base md:text-lg text-foreground/75 leading-relaxed font-light">
              Our process is tactile. We begin every project surrounded by physical materials—feeling the weight of stone, the drape of linen, the warmth of aged timber. We believe that true luxury lies in the quality of the raw materials and the care with which they are assembled.
            </motion.p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" as const }}
            viewport={{ once: true, margin: "-100px" }}
            className="md:w-1/2 aspect-[16/9] md:aspect-[4/5] relative"
          >
            <img src="/behind-scenes.png" alt="Behind the scenes at the design studio" className="w-full h-full object-cover shadow-xl" loading="lazy" />
          </motion.div>
        </div>
      </section>

      {/* 7. Contact Section */}
      <section id="contact" className="py-24 md:py-36 bg-muted/40 border-t border-border">
        <div className="max-w-6xl mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-start">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeUp}><Eyebrow>Inquire</Eyebrow></motion.div>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-serif font-light mb-8 text-foreground leading-[1.1] tracking-[-0.01em]">
                Let's create something beautiful.
              </motion.h2>
              <motion.p variants={fadeUp} className="text-base md:text-lg font-light text-foreground/75 leading-relaxed mb-10">
                We are currently accepting new commissions for full-home renovations and boutique commercial spaces. Tell us about your vision.
              </motion.p>
              <motion.div variants={fadeUp} className="space-y-2 text-sm font-light text-foreground/70">
                <p className="uppercase tracking-[0.2em] text-xs text-gold mb-3">Studio</p>
                <p>hello@sidetoside.studio</p>
                <p>By appointment • London &amp; New York</p>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" as const }}
              viewport={{ once: true }}
              className="bg-card p-8 md:p-10 border border-card-border shadow-sm"
            >
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-foreground/70 font-sans uppercase tracking-[0.2em] text-xs">Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Jane Doe" autoComplete="name" className="bg-transparent border-border text-foreground placeholder:text-muted-foreground rounded-none focus-visible:ring-gold h-12" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-foreground/70 font-sans uppercase tracking-[0.2em] text-xs">Email</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="jane@example.com" autoComplete="email" className="bg-transparent border-border text-foreground placeholder:text-muted-foreground rounded-none focus-visible:ring-gold h-12" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="inquiry"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-foreground/70 font-sans uppercase tracking-[0.2em] text-xs">Project Details</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Tell us about your space..."
                            className="bg-transparent border-border text-foreground placeholder:text-muted-foreground rounded-none min-h-[120px] focus-visible:ring-gold resize-none"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full bg-gold text-gold-foreground hover:opacity-90 rounded-none h-14 font-sans uppercase tracking-[0.2em] text-xs transition-opacity duration-200 cursor-pointer">
                    Submit Inquiry
                  </Button>
                </form>
              </Form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 md:px-16 lg:px-32 bg-background border-t border-border flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="font-serif text-lg tracking-[0.2em] uppercase text-foreground">Side to Side</div>
        <div className="flex gap-8 text-xs font-light text-muted-foreground uppercase tracking-[0.2em]">
          <a href="#" className="hover:text-foreground transition-colors duration-200">Instagram</a>
          <a href="#" className="hover:text-foreground transition-colors duration-200">Pinterest</a>
          <a href="#" className="hover:text-foreground transition-colors duration-200">Journal</a>
        </div>
        <div className="text-xs text-muted-foreground font-light tracking-wide">
          © {new Date().getFullYear()} Side to Side Studio. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
