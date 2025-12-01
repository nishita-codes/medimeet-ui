import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Calendar, LogOut, User } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { BookAppointmentDialog } from "@/components/appointments/BookAppointmentDialog";

const PatientDashboard = () => {
  const { token, userId, logout } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (token && userId) {
      fetchAppointments();
    }
  }, [token, userId]);

  const fetchAppointments = async () => {
    try {
      const data = await api.appointments.getByPatient(userId!, token!);
      setAppointments(data);
    } catch (error) {
      toast.error("Failed to load appointments");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold">Patient Dashboard</h1>
            <p className="text-muted-foreground mt-2">
              Manage your appointments and health
            </p>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6">
          <BookAppointmentDialog onSuccess={fetchAppointments}>
            <Card className="p-6 shadow-soft hover:shadow-medium transition-smooth cursor-pointer">
              <div className="flex items-center space-x-4">
                <div className="bg-medical-blue-light p-3 rounded-lg">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Book Appointment</h3>
                  <p className="text-sm text-muted-foreground">
                    Find a doctor and schedule
                  </p>
                </div>
              </div>
            </Card>
          </BookAppointmentDialog>

          <Card className="p-6 shadow-soft hover:shadow-medium transition-smooth cursor-pointer">
            <div className="flex items-center space-x-4">
              <div className="bg-medical-green-light p-3 rounded-lg">
                <User className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold">My Profile</h3>
                <p className="text-sm text-muted-foreground">
                  Update your information
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 shadow-soft">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">
                {appointments.length}
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Total Appointments
              </p>
            </div>
          </Card>
        </div>

        {/* Appointments */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Your Appointments</h2>
          {loading ? (
            <p className="text-muted-foreground">Loading appointments...</p>
          ) : appointments.length === 0 ? (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">
                No appointments yet. Book your first appointment!
              </p>
            </Card>
          ) : (
            <div className="grid gap-4">
              {appointments.map((apt: any) => (
                <Card key={apt.id} className="p-6 shadow-soft">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-lg">
                        {apt.reason || "Checkup"}
                      </h3>
                      <p className="text-muted-foreground">
                        Dr. {apt.doctor?.name}
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {new Date(apt.appointmentDate).toLocaleString()}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        apt.status === "Confirmed"
                          ? "bg-medical-green-light text-accent"
                          : apt.status === "Pending"
                          ? "bg-medical-blue-light text-primary"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {apt.status}
                    </span>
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

export default PatientDashboard;
