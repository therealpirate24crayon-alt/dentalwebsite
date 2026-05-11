import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Facebook, Linkedin, Instagram } from "lucide-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email"),
  date: z.string().min(1, "Please select a date"),
  time: z.string().min(1, "Please select a time"),
  doctor: z.string().min(1, "Please select a doctor"),
  consent: z.boolean().refine((v) => v === true, "You must agree to continue"),
});

type FormValues = z.infer<typeof formSchema>;

export function Footer() {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      date: "",
      time: "",
      doctor: "",
      consent: false,
    },
  });

  const onSubmit = (data: FormValues) => {
    console.log("Booking submitted:", data);
    form.reset();
  };

  return (
    <footer className="bg-black text-white py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium leading-tight mb-8 sm:mb-10">
            Let's Make<br />That Smile Shine!
          </h2>

          <div className="space-y-4 mb-10 sm:mb-12">
            <div className="flex items-start gap-3 text-white/60 text-sm">
              <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#C0392B]" />
              <span>12 Harley Street, London, W1G 9PG</span>
            </div>
            <div className="flex items-center gap-3 text-white/60 text-sm">
              <Phone className="w-4 h-4 flex-shrink-0 text-[#C0392B]" />
              <span>+44 (0) 20 7946 0958</span>
            </div>
            <div className="flex items-center gap-3 text-white/60 text-sm">
              <Mail className="w-4 h-4 flex-shrink-0 text-[#C0392B]" />
              <span>hello@brighter.dental</span>
            </div>
          </div>

          {/* Social links */}
          <div className="flex gap-5 sm:gap-6 mb-12 sm:mb-16">
            {[
              { icon: Facebook, label: "Facebook" },
              { icon: Linkedin, label: "LinkedIn" },
              { icon: Instagram, label: "Instagram" },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                data-testid={`link-social-${label.toLowerCase()}`}
                className="flex items-center gap-2 text-white/40 hover:text-white transition-colors text-sm font-medium"
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{label}</span>
              </a>
            ))}
          </div>

          {/* Massive brand text */}
          <div aria-hidden="true" className="overflow-hidden">
            <p className="text-[20vw] lg:text-[10vw] font-black tracking-tighter leading-none text-white/5 select-none">
              brighter
            </p>
          </div>
        </motion.div>

        {/* Right Column — Booking Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="bg-white/5 border border-white/10 rounded-3xl p-5 sm:p-8"
        >
          <h3 className="text-xl sm:text-2xl font-serif font-medium mb-5 sm:mb-6">Book Your Appointment</h3>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" data-testid="form-booking">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/70 text-xs uppercase tracking-wider">Full Name</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder="Jane Doe"
                          data-testid="input-name"
                          className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-white/50"
                        />
                      </FormControl>
                      <FormMessage className="text-red-400 text-xs" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/70 text-xs uppercase tracking-wider">Phone</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder="+44 7700 900000"
                          data-testid="input-phone"
                          className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-white/50"
                        />
                      </FormControl>
                      <FormMessage className="text-red-400 text-xs" />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/70 text-xs uppercase tracking-wider">Email</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="email"
                        placeholder="jane@example.com"
                        data-testid="input-email"
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-white/50"
                      />
                    </FormControl>
                    <FormMessage className="text-red-400 text-xs" />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/70 text-xs uppercase tracking-wider">Preferred Date</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="date"
                          data-testid="input-date"
                          className="bg-white/10 border-white/20 text-white [color-scheme:dark] focus:border-white/50"
                        />
                      </FormControl>
                      <FormMessage className="text-red-400 text-xs" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="time"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/70 text-xs uppercase tracking-wider">Preferred Time</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-time" className="bg-white/10 border-white/20 text-white focus:border-white/50">
                            <SelectValue placeholder="Select time" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="08:00">8:00 AM</SelectItem>
                          <SelectItem value="09:00">9:00 AM</SelectItem>
                          <SelectItem value="10:00">10:00 AM</SelectItem>
                          <SelectItem value="11:00">11:00 AM</SelectItem>
                          <SelectItem value="13:00">1:00 PM</SelectItem>
                          <SelectItem value="14:00">2:00 PM</SelectItem>
                          <SelectItem value="15:00">3:00 PM</SelectItem>
                          <SelectItem value="16:00">4:00 PM</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage className="text-red-400 text-xs" />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="doctor"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/70 text-xs uppercase tracking-wider">Doctor Preference</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-doctor" className="bg-white/10 border-white/20 text-white focus:border-white/50">
                          <SelectValue placeholder="Select a doctor" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="any">No Preference</SelectItem>
                        <SelectItem value="mitchell">Dr. Sarah Mitchell</SelectItem>
                        <SelectItem value="park">Dr. James Park</SelectItem>
                        <SelectItem value="rodriguez">Dr. Emma Rodriguez</SelectItem>
                        <SelectItem value="chen">Dr. Michael Chen</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage className="text-red-400 text-xs" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="consent"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start gap-3 space-y-0">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        data-testid="checkbox-consent"
                        className="border-white/30 mt-0.5"
                      />
                    </FormControl>
                    <div>
                      <FormLabel className="text-white/60 text-xs leading-relaxed cursor-pointer">
                        I agree to be contacted by Brighter Dental regarding my appointment request and understand my data will be handled in accordance with our privacy policy.
                      </FormLabel>
                      <FormMessage className="text-red-400 text-xs mt-1" />
                    </div>
                  </FormItem>
                )}
              />

              <button
                type="submit"
                data-testid="button-book-now"
                className="w-full bg-[#C0392B] hover:bg-[#a93226] text-white font-bold py-4 rounded-full uppercase tracking-widest text-sm transition-colors mt-2"
              >
                Book Now
              </button>
            </form>
          </Form>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-white/30 text-xs">
        <span>© 2026 Brighter Dental. All rights reserved.</span>
        <span>Designed with care.</span>
      </div>
    </footer>
  );
}
