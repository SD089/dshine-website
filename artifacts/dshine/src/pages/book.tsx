import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useListPackages, useCreateBooking } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

const bookingSchema = z.object({
  packageId: z.coerce.number().min(1, "Bitte wählen Sie ein Paket"),
  name: z.string().min(2, "Name ist erforderlich"),
  email: z.string().email("Ungültige E-Mail-Adresse"),
  phone: z.string().min(5, "Telefonnummer ist erforderlich"),
  carModel: z.string().min(2, "Fahrzeugmodell ist erforderlich"),
  message: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

export default function Book() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const defaultPackageId = searchParams.get("package") || "";
  
  const { data: packages, isLoading: packagesLoading } = useListPackages();
  const createBooking = useCreateBooking();
  const { toast } = useToast();

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      packageId: defaultPackageId ? Number(defaultPackageId) : 0,
      name: "",
      email: "",
      phone: "",
      carModel: "",
      message: "",
    },
  });

  function onSubmit(data: BookingFormValues) {
    createBooking.mutate({ data }, {
      onSuccess: () => {
        toast({
          title: "Buchung erfolgreich",
          description: "Wir haben Ihre Anfrage erhalten und melden uns in Kürze.",
        });
        form.reset();
      },
      onError: () => {
        toast({
          title: "Fehler",
          description: "Ihre Buchung konnte nicht gesendet werden. Bitte versuchen Sie es später noch einmal.",
          variant: "destructive",
        });
      }
    });
  }

  return (
    <Layout>
      <section className="py-24 md:py-32 bg-black min-h-[80vh] flex items-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto">
            <div className="mb-12">
              <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-4">Termin <span className="text-primary">Buchen</span></h1>
              <p className="text-white/50 font-light text-lg">Hinterlassen Sie uns Ihre Daten und das gewünschte Paket. Wir kontaktieren Sie umgehend für eine Terminvereinbarung.</p>
            </div>

            <div className="bg-card border border-white/10 p-8 md:p-12 relative">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                  
                  <FormField
                    control={form.control}
                    name="packageId"
                    render={({ field }) => (
                      <FormItem>
                        <Label className="text-xs uppercase tracking-widest text-white/50 mb-2 block">Gewünschtes Paket</Label>
                        <Select 
                          onValueChange={field.onChange} 
                          defaultValue={field.value ? String(field.value) : undefined}
                        >
                          <FormControl>
                            <SelectTrigger className="h-14 bg-background border-white/10 rounded-none focus:ring-primary focus:border-primary">
                              <SelectValue placeholder={packagesLoading ? "Lade Pakete..." : "Paket auswählen"} />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="bg-card border-white/10 rounded-none">
                            {packages?.map((pkg) => (
                              <SelectItem key={pkg.id} value={String(pkg.id)} className="focus:bg-primary/20">
                                {pkg.name} - {pkg.price}€
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <Label className="text-xs uppercase tracking-widest text-white/50 mb-2 block">Name</Label>
                          <FormControl>
                            <Input placeholder="Max Mustermann" {...field} className="h-14 bg-background border-white/10 rounded-none focus:border-primary focus-visible:ring-1 focus-visible:ring-primary" />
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
                            <Input placeholder="max@beispiel.de" type="email" {...field} className="h-14 bg-background border-white/10 rounded-none focus:border-primary focus-visible:ring-1 focus-visible:ring-primary" />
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
                          <Label className="text-xs uppercase tracking-widest text-white/50 mb-2 block">Telefon</Label>
                          <FormControl>
                            <Input placeholder="+49 123 456789" {...field} className="h-14 bg-background border-white/10 rounded-none focus:border-primary focus-visible:ring-1 focus-visible:ring-primary" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="carModel"
                      render={({ field }) => (
                        <FormItem>
                          <Label className="text-xs uppercase tracking-widest text-white/50 mb-2 block">Fahrzeugmodell</Label>
                          <FormControl>
                            <Input placeholder="z.B. Porsche 911 GT3" {...field} className="h-14 bg-background border-white/10 rounded-none focus:border-primary focus-visible:ring-1 focus-visible:ring-primary" />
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
                        <Label className="text-xs uppercase tracking-widest text-white/50 mb-2 block">Nachricht (Optional)</Label>
                        <FormControl>
                          <Textarea 
                            placeholder="Besondere Wünsche oder Fragen..." 
                            className="min-h-[120px] bg-background border-white/10 rounded-none focus:border-primary focus-visible:ring-1 focus-visible:ring-primary resize-y" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    className="w-full h-16 rounded-none text-sm font-bold uppercase tracking-widest bg-primary hover:bg-primary/90 text-white transition-colors"
                    disabled={createBooking.isPending}
                  >
                    {createBooking.isPending ? "Wird gesendet..." : "Buchungsanfrage Senden"}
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
