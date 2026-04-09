import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAdminMe, useGetAdminStats, useListBookings, useUpdateBookingStatus, useListContactMessages, useReplyToContactMessage, getListBookingsQueryKey, getListContactMessagesQueryKey, getGetAdminStatsQueryKey, useAdminLogout, getAdminMeQueryKey } from "@workspace/api-client-react";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LogOut, Calendar, Mail, CheckCircle, Clock, XCircle, Euro } from "lucide-react";
import { format } from "date-fns";
import { useQueryClient } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";

const statusLabel: Record<string, string> = {
  pending: "Offen",
  confirmed: "Bestätigt",
  completed: "Abgeschlossen",
  cancelled: "Storniert",
};

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const { data: me, isLoading: meLoading } = useAdminMe();
  const logout = useAdminLogout();
  
  const { data: stats } = useGetAdminStats();
  const { data: bookings } = useListBookings();
  const { data: messages } = useListContactMessages();
  
  const updateBooking = useUpdateBookingStatus();
  const replyMessage = useReplyToContactMessage();

  const [replyText, setReplyText] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  useEffect(() => {
    if (!meLoading && (!me || !me.loggedIn)) {
      setLocation("/admin");
    }
  }, [me, meLoading, setLocation]);

  if (meLoading || !me?.loggedIn) {
    return <div className="min-h-screen bg-black flex items-center justify-center"><div className="animate-spin w-8 h-8 border-2 border-white border-t-transparent rounded-full" /></div>;
  }

  const handleLogout = (redirectTo: string = "/admin") => {
    logout.mutate(undefined, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getAdminMeQueryKey() });
        queryClient.clear();
        setLocation(redirectTo);
      }
    });
  };

  const handleUpdateBooking = (id: number, status: "pending" | "confirmed" | "completed" | "cancelled") => {
    updateBooking.mutate({ id, data: { status } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListBookingsQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetAdminStatsQueryKey() });
      }
    });
  };

  const handleReplyMessage = (id: number) => {
    if (!replyText.trim()) return;
    replyMessage.mutate({ id, data: { reply: replyText } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListContactMessagesQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetAdminStatsQueryKey() });
        setReplyText("");
        setSelectedId(null);
      }
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#111111]">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleLogout("/")}
              className="text-xl font-bold tracking-tight text-white hover:text-white/70 transition-colors cursor-pointer"
              title="Abmelden und zur Startseite"
            >
              DShine.
            </button>
            <span className="text-white/30 text-sm">Admin-Bereich</span>
          </div>
          
          <Button variant="ghost" size="sm" onClick={() => handleLogout("/")} className="text-white/50 hover:text-white text-xs tracking-wide gap-2">
            <LogOut className="w-4 h-4" /> Abmelden
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-card border border-white/10 p-6 rounded-lg">
            <div className="flex items-center gap-3 text-white/50 mb-4">
              <Calendar className="w-4 h-4" />
              <h3 className="text-xs font-bold uppercase tracking-widest">Anfragen</h3>
            </div>
            <div className="text-3xl font-light">{stats?.totalBookings || 0}</div>
          </div>
          <div className="bg-card border border-white/10 p-6 rounded-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1 h-full bg-yellow-500 rounded-r-lg" />
            <div className="flex items-center gap-3 text-white/50 mb-4">
              <Clock className="w-4 h-4" />
              <h3 className="text-xs font-bold uppercase tracking-widest">Offen</h3>
            </div>
            <div className="text-3xl font-light">{stats?.pendingBookings || 0}</div>
          </div>
          <div className="bg-card border border-white/10 p-6 rounded-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1 h-full bg-white rounded-r-lg" />
            <div className="flex items-center gap-3 text-white/50 mb-4">
              <Mail className="w-4 h-4" />
              <h3 className="text-xs font-bold uppercase tracking-widest">Unbeantwortet</h3>
            </div>
            <div className="text-3xl font-light">{stats?.unrepliedMessages || 0}</div>
          </div>
          <div className="bg-card border border-white/10 p-6 rounded-lg">
            <div className="flex items-center gap-3 text-white/50 mb-4">
              <Euro className="w-4 h-4" />
              <h3 className="text-xs font-bold uppercase tracking-widest">Umsatz (Est.)</h3>
            </div>
            <div className="text-3xl font-light">{stats?.revenueEstimate || 0}€</div>
          </div>
        </div>

        <Tabs defaultValue="bookings" className="w-full">
          <TabsList className="bg-transparent border-b border-white/10 w-full justify-start rounded-none h-12 p-0 mb-8">
            <TabsTrigger value="bookings" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-white rounded-none h-12 px-8 uppercase text-xs tracking-widest font-bold text-white/50 data-[state=active]:text-white">
              Buchungen
            </TabsTrigger>
            <TabsTrigger value="messages" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-white rounded-none h-12 px-8 uppercase text-xs tracking-widest font-bold text-white/50 data-[state=active]:text-white">
              Nachrichten
            </TabsTrigger>
          </TabsList>

          <TabsContent value="bookings" className="space-y-4">
            {bookings?.length === 0 && <div className="text-center text-white/50 py-12 border border-white/10 border-dashed rounded-lg">Keine Buchungen vorhanden.</div>}
            
            <div className="flex flex-col gap-4">
              {bookings?.map((booking) => (
                <div key={booking.id} className="bg-card border border-white/10 rounded-lg p-6 flex flex-col md:flex-row gap-6 md:items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <span className="text-sm font-bold uppercase tracking-widest">{booking.name}</span>
                      <span className="text-xs text-white/30 font-mono">{format(new Date(booking.createdAt), "dd.MM.yyyy HH:mm")}</span>
                      <Badge variant="outline" className={`rounded text-[10px] uppercase tracking-wider ${
                        booking.status === 'pending' ? 'border-yellow-500/50 text-yellow-500' :
                        booking.status === 'confirmed' ? 'border-blue-500/50 text-blue-500' :
                        booking.status === 'completed' ? 'border-green-500/50 text-green-500' :
                        'border-red-500/50 text-red-500'
                      }`}>
                        {statusLabel[booking.status] ?? booking.status}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-white/70 mb-4">
                      <div><span className="text-white/30 text-xs block uppercase mb-1">Paket</span>{booking.packageName}</div>
                      <div><span className="text-white/30 text-xs block uppercase mb-1">Fahrzeug</span>{booking.carModel}</div>
                      <div><span className="text-white/30 text-xs block uppercase mb-1">Telefon</span>{booking.phone}</div>
                      <div><span className="text-white/30 text-xs block uppercase mb-1">E-Mail</span>{booking.email}</div>
                    </div>
                    {booking.message && (
                      <div className="bg-black/50 p-3 text-sm text-white/60 border border-white/5 rounded italic">"{booking.message}"</div>
                    )}
                  </div>
                  
                  <div className="flex flex-wrap md:flex-col gap-2 shrink-0">
                    {booking.status === 'pending' && (
                      <Button size="sm" onClick={() => handleUpdateBooking(booking.id, 'confirmed')} className="rounded bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 border border-blue-500/20">
                        <CheckCircle className="w-4 h-4 mr-2" /> Bestätigen
                      </Button>
                    )}
                    {booking.status === 'confirmed' && (
                      <Button size="sm" onClick={() => handleUpdateBooking(booking.id, 'completed')} className="rounded bg-green-500/10 text-green-400 hover:bg-green-500/20 border border-green-500/20">
                        <CheckCircle className="w-4 h-4 mr-2" /> Abschließen
                      </Button>
                    )}
                    {(booking.status === 'pending' || booking.status === 'confirmed') && (
                      <Button size="sm" variant="outline" onClick={() => handleUpdateBooking(booking.id, 'cancelled')} className="rounded border-red-500/20 text-red-400 hover:bg-red-500/10 hover:text-red-400">
                        <XCircle className="w-4 h-4 mr-2" /> Stornieren
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="messages" className="space-y-4">
            {messages?.length === 0 && <div className="text-center text-white/50 py-12 border border-white/10 border-dashed rounded-lg">Keine Nachrichten vorhanden.</div>}
            
            <div className="flex flex-col gap-4">
              {messages?.map((msg) => (
                <div key={msg.id} className="bg-card border border-white/10 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="text-sm font-bold uppercase tracking-widest">{msg.name}</span>
                      <span className="text-xs text-white/30 font-mono">{format(new Date(msg.createdAt), "dd.MM.yyyy HH:mm")}</span>
                      {msg.repliedAt ? (
                        <Badge variant="outline" className="rounded text-[10px] uppercase tracking-wider border-green-500/50 text-green-500">Beantwortet</Badge>
                      ) : (
                        <Badge variant="outline" className="rounded text-[10px] uppercase tracking-wider border-white/50 text-white">Neu</Badge>
                      )}
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <div className="text-sm font-medium mb-1">Betreff: {msg.subject}</div>
                    <div className="text-white/50 text-sm">Von: {msg.email} {msg.phone && `| Tel: ${msg.phone}`}</div>
                  </div>
                  
                  <div className="bg-black/50 p-4 text-sm text-white/80 border border-white/5 rounded mb-4">
                    {msg.message}
                  </div>

                  {msg.adminReply ? (
                    <div className="bg-white/5 border border-white/20 rounded p-4 text-sm text-white/80">
                      <span className="text-xs font-bold uppercase text-white/60 block mb-2">Ihre Antwort vom {format(new Date(msg.repliedAt!), "dd.MM.yyyy")}:</span>
                      {msg.adminReply}
                    </div>
                  ) : (
                    <Dialog open={selectedId === msg.id} onOpenChange={(open) => !open && setSelectedId(null)}>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" className="rounded border-white/20 text-xs uppercase tracking-widest hover:bg-white/5" onClick={() => setSelectedId(msg.id)}>
                          Antworten
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="bg-card border-white/10 rounded sm:max-w-[500px]">
                        <DialogHeader>
                          <DialogTitle className="uppercase tracking-widest">Antwort an {msg.name}</DialogTitle>
                        </DialogHeader>
                        <div className="py-4">
                          <Textarea 
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            placeholder="Ihre Antwort..."
                            className="min-h-[150px] bg-background border-white/10 rounded focus:border-white resize-y"
                          />
                        </div>
                        <Button 
                          onClick={() => handleReplyMessage(msg.id)}
                          disabled={!replyText.trim() || replyMessage.isPending}
                          className="w-full rounded bg-white text-black hover:bg-white/90 uppercase tracking-widest text-xs font-bold h-12"
                        >
                          {replyMessage.isPending ? "Wird gesendet..." : "Antwort absenden"}
                        </Button>
                      </DialogContent>
                    </Dialog>
                  )}
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
