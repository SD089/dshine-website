import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { useAdminLogin, useAdminMe } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { useEffect } from "react";
import { Lock } from "lucide-react";

const loginSchema = z.object({
  password: z.string().min(1, "Passwort ist erforderlich"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function AdminLogin() {
  const [, setLocation] = useLocation();
  const { data: me, isLoading: meLoading } = useAdminMe();
  const login = useAdminLogin();
  const { toast } = useToast();

  useEffect(() => {
    if (!meLoading && me?.loggedIn) {
      setLocation("/admin/dashboard");
    }
  }, [me, meLoading, setLocation]);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      password: "",
    },
  });

  function onSubmit(data: LoginFormValues) {
    login.mutate({ data }, {
      onSuccess: () => {
        setLocation("/admin/dashboard");
      },
      onError: () => {
        toast({
          title: "Zugriff verweigert",
          description: "Das eingegebene Passwort ist falsch.",
          variant: "destructive",
        });
      }
    });
  }

  if (meLoading) {
    return <div className="min-h-screen bg-black flex items-center justify-center" />;
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="w-full max-w-md bg-card border border-white/10 p-10 relative z-10">
        <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
        
        <div className="text-center mb-10">
          <div className="w-16 h-16 mx-auto bg-white/5 border border-white/10 rounded-full flex items-center justify-center mb-6">
            <Lock className="w-6 h-6 text-primary" />
          </div>
          <h1 className="text-2xl font-bold uppercase tracking-widest mb-2">Admin Portal</h1>
          <p className="text-white/50 text-sm">DShine Studio Management</p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <Label className="text-xs uppercase tracking-widest text-white/50 mb-2 block text-center">Passwort</Label>
                  <FormControl>
                    <Input 
                      type="password" 
                      placeholder="••••••••" 
                      {...field} 
                      className="h-14 text-center bg-background border-white/10 rounded-none focus:border-primary focus-visible:ring-1 focus-visible:ring-primary tracking-widest" 
                    />
                  </FormControl>
                  <FormMessage className="text-center" />
                </FormItem>
              )}
            />

            <Button 
              type="submit" 
              className="w-full h-14 rounded-none text-sm font-bold uppercase tracking-widest bg-primary hover:bg-primary/90 text-white transition-colors"
              disabled={login.isPending}
            >
              {login.isPending ? "Prüfe..." : "Einloggen"}
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
