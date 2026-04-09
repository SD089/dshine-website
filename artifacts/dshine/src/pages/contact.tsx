import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { useSubmitContact } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { Mail, MapPin, Phone } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Name ist erforderlich"),
  email: z.string().email("Ungültige E-Mail-Adresse"),
  phone: z.string().optional(),
  subject: z.string().min(2, "Betreff ist erforderlich"),
  message: z.string().min(10, "Nachricht muss mindestens 10 Zeichen lang sein"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact() {
  const submitContact = useSubmitContact();
  const { toast } = useToast();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  function onSubmit(data: ContactFormValues) {
    submitContact.mutate({ data }, {
      onSuccess: () => {
        toast({
          title: "Nachricht gesendet",
          description: "Wir werden uns schnellstmöglich bei Ihnen melden.",
        });
        form.reset();
      },
      onError: () => {
        toast({
          title: "Fehler",
          description: "Ihre Nachricht konnte nicht gesendet werden.",
          variant: "destructive",
        });
      }
    });
  }

  return (
    <Layout>
      <section className="py-24 md:py-32 bg-black min-h-[80vh] relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 blur-[150px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            <div className="lg:col-span-4 flex flex-col justify-center">
              <div className="mb-12">
                <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-4">Kontakt <br/><span className="text-primary">Aufnehmen</span></h1>
                <p className="text-white/50 font-light text-lg">Fragen zu unseren Paketen oder individuelle Wünsche? Wir sind für Sie da.</p>
              </div>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-widest mb-1">Studio</h4>
                    <p className="text-white/50 text-sm">DShine Detailing<br/>(Adresse auf Anfrage)<br/>Deutschland</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-widest mb-1">Email</h4>
                    <p className="text-white/50 text-sm">info@dshine.de</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-widest mb-1">Telefon</h4>
                    <p className="text-white/50 text-sm">+49 151 1234567</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 bg-card border border-white/10 p-8 md:p-12 relative">
              <div className="absolute top-0 right-0 w-1 h-full bg-primary" />
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <Label className="text-xs uppercase tracking-widest text-white/50 mb-2 block">Name</Label>
                          <FormControl>
                            <Input placeholder="Ihr Name" {...field} className="h-14 bg-background border-white/10 rounded-none focus:border-primary focus-visible:ring-1 focus-visible:ring-primary" />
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
                          <Label className="text-xs uppercase tracking-widest text-white/50 mb-2 block">E-Mail</Label>
                          <FormControl>
                            <Input placeholder="Ihre E-Mail" type="email" {...field} className="h-14 bg-background border-white/10 rounded-none focus:border-primary focus-visible:ring-1 focus-visible:ring-primary" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <Label className="text-xs uppercase tracking-widest text-white/50 mb-2 block">Telefon (Optional)</Label>
                          <FormControl>
                            <Input placeholder="Ihre Nummer" {...field} className="h-14 bg-background border-white/10 rounded-none focus:border-primary focus-visible:ring-1 focus-visible:ring-primary" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="subject"
                      render={({ field }) => (
                        <FormItem>
                          <Label className="text-xs uppercase tracking-widest text-white/50 mb-2 block">Betreff</Label>
                          <FormControl>
                            <Input placeholder="Worum geht es?" {...field} className="h-14 bg-background border-white/10 rounded-none focus:border-primary focus-visible:ring-1 focus-visible:ring-primary" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <Label className="text-xs uppercase tracking-widest text-white/50 mb-2 block">Nachricht</Label>
                        <FormControl>
                          <Textarea 
                            placeholder="Ihre Nachricht an uns..." 
                            className="min-h-[150px] bg-background border-white/10 rounded-none focus:border-primary focus-visible:ring-1 focus-visible:ring-primary resize-y" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    className="w-full md:w-auto px-12 h-14 rounded-none text-sm font-bold uppercase tracking-widest bg-primary hover:bg-primary/90 text-white transition-colors"
                    disabled={submitContact.isPending}
                  >
                    {submitContact.isPending ? "Wird gesendet..." : "Nachricht Senden"}
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
