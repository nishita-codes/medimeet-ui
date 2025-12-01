import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar, LogOut, Users, Clock, CheckCircle, XCircle } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

interface Appointment {
  id: number;
  patient: { id: number; name: string; email: string; phone: string };
  doctor: { id: number; name: string };
  appointmentDate: string;
  reason: string;
  status: string;
}

const DoctorDashboard = () => {
  const { token, userId, logout } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (token && userId) {
      fetchAppointments();
    }
  }, [token, userId]);

  const fetchAppointments = async () => {
    try {
      const data = await api.appointments.getByDoctor(userId!, token!);
      setAppointments(data);
    } catch (error) {
      toast.error("Failed to load appointments");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (appointmentId: number, newStatus: string) => {
    try {
      await api.appointments.updateStatus(appointmentId, newStatus, token!);
      toast.success(`Appointment ${newStatus.toLowerCase()}`);
      fetchAppointments();
    } catch (error) {
      toast.error("Failed to update appointment status");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const todayAppointments = appointments.filter((apt) => {
    const aptDate = new Date(apt.appointmentDate).toDateString();
    const today = new Date().toDateString();
    return aptDate === today;
  });

  const pendingAppointments = appointments.filter((apt) => apt.status === "Pending");
  const confirmedAppointments = appointments.filter((apt) => apt.status === "Confirmed");

  const uniquePatients = new Set(appointments.map((apt) => apt.patient.id)).size;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Confirmed":
        return <Badge className="bg-accent/10 text-accent border-accent/20">Confirmed</Badge>;
      case "Pending":
        return <Badge className="bg-primary/10 text-primary border-primary/20">Pending</Badge>;
      case "Cancelled":
        return <Badge variant="destructive">Cancelled</Badge>;
      case "Completed":
        return <Badge className="bg-muted text-muted-foreground">Completed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold">Doctor Dashboard</h1>
            <p className="text-muted-foreground mt-2">
              Manage your appointments and patients
            </p>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6">
          <Card className="p-6 shadow-soft">
            <div className="flex items-center space-x-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-muted-foreground">Today</h3>
                <p className="text-2xl font-bold mt-1">{todayAppointments.length}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 shadow-soft">
            <div className="flex items-center space-x-4">
              <div className="bg-amber-500/10 p-3 rounded-lg">
                <Clock className="h-6 w-6 text-amber-500" />
              </div>
              <div>
                <h3 className="font-semibold text-muted-foreground">Pending</h3>
                <p className="text-2xl font-bold mt-1">{pendingAppointments.length}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 shadow-soft">
            <div className="flex items-center space-x-4">
              <div className="bg-accent/10 p-3 rounded-lg">
                <CheckCircle className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-muted-foreground">Confirmed</h3>
                <p className="text-2xl font-bold mt-1">{confirmedAppointments.length}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 shadow-soft">
            <div className="flex items-center space-x-4">
              <div className="bg-secondary p-3 rounded-lg">
                <Users className="h-6 w-6 text-secondary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-muted-foreground">Patients</h3>
                <p className="text-2xl font-bold mt-1">{uniquePatients}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Appointments List */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Your Appointments</h2>
          {loading ? (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">Loading appointments...</p>
            </Card>
          ) : appointments.length === 0 ? (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">No appointments scheduled yet.</p>
            </Card>
          ) : (
            <div className="grid gap-4">
              {appointments.map((apt) => (
                <Card key={apt.id} className="p-6 shadow-soft">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-lg">{apt.patient.name}</h3>
                        {getStatusBadge(apt.status)}
                      </div>
                      <p className="text-muted-foreground">{apt.reason || "General Checkup"}</p>
                      <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {new Date(apt.appointmentDate).toLocaleDateString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {new Date(apt.appointmentDate).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        Contact: {apt.patient.email} | {apt.patient.phone}
                      </p>
                    </div>

                    {apt.status === "Pending" && (
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => handleStatusChange(apt.id, "Confirmed")}
                          className="bg-accent hover:bg-accent/90"
                        >
                          <CheckCircle className="mr-1 h-4 w-4" />
                          Confirm
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleStatusChange(apt.id, "Cancelled")}
                        >
                          <XCircle className="mr-1 h-4 w-4" />
                          Cancel
                        </Button>
                      </div>
                    )}

                    {apt.status === "Confirmed" && (
                      <Select
                        value={apt.status}
                        onValueChange={(value) => handleStatusChange(apt.id, value)}
                      >
                        <SelectTrigger className="w-[140px]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Confirmed">Confirmed</SelectItem>
                          <SelectItem value="Completed">Completed</SelectItem>
                          <SelectItem value="Cancelled">Cancelled</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
