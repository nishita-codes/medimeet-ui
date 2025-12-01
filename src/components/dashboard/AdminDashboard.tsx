import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  LogOut,
  Users,
  UserCheck,
  Shield,
  Calendar,
  Plus,
  Mail,
  Phone,
} from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

interface Patient {
  id: number;
  name: string;
  email: string;
  phone: string;
  gender: string;
  date_of_birth: string;
}

interface Doctor {
  id: number;
  name: string;
  email: string;
  specialization: string;
  available_days: string;
}

interface Appointment {
  id: number;
  patient: { id: number; name: string };
  doctor: { id: number; name: string; specialization: string };
  appointmentDate: string;
  reason: string;
  status: string;
}

const AdminDashboard = () => {
  const { token, logout } = useAuth();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [addDoctorOpen, setAddDoctorOpen] = useState(false);
  const [newDoctor, setNewDoctor] = useState({
    name: "",
    email: "",
    specialization: "",
    available_days: "",
    password_hash: "",
  });
  const navigate = useNavigate();

  useEffect(() => {
    if (token) {
      fetchAllData();
    }
  }, [token]);

  const fetchAllData = async () => {
    try {
      const [patientsData, doctorsData, appointmentsData] = await Promise.all([
        api.patients.getAll(token!),
        api.doctors.getAll(token!),
        api.appointments.getAll(token!),
      ]);
      setPatients(patientsData);
      setDoctors(doctorsData);
      setAppointments(appointmentsData);
    } catch (error) {
      toast.error("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  const handleAddDoctor = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.doctors.create(newDoctor, token!);
      toast.success("Doctor added successfully");
      setAddDoctorOpen(false);
      setNewDoctor({
        name: "",
        email: "",
        specialization: "",
        available_days: "",
        password_hash: "",
      });
      fetchAllData();
    } catch (error) {
      toast.error("Failed to add doctor");
    }
  };

  const handleStatusChange = async (appointmentId: number, newStatus: string) => {
    try {
      await api.appointments.updateStatus(appointmentId, newStatus, token!);
      toast.success(`Appointment ${newStatus.toLowerCase()}`);
      fetchAllData();
    } catch (error) {
      toast.error("Failed to update appointment status");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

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

  const specializations = [
    "Cardiology",
    "Dermatology",
    "Neurology",
    "Orthopedics",
    "Pediatrics",
    "General Medicine",
    "Psychiatry",
    "Ophthalmology",
  ];

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground mt-2">
              System management and oversight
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
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-muted-foreground">Patients</h3>
                <p className="text-2xl font-bold mt-1">{patients.length}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 shadow-soft">
            <div className="flex items-center space-x-4">
              <div className="bg-accent/10 p-3 rounded-lg">
                <UserCheck className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-muted-foreground">Doctors</h3>
                <p className="text-2xl font-bold mt-1">{doctors.length}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 shadow-soft">
            <div className="flex items-center space-x-4">
              <div className="bg-secondary p-3 rounded-lg">
                <Calendar className="h-6 w-6 text-secondary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-muted-foreground">Appointments</h3>
                <p className="text-2xl font-bold mt-1">{appointments.length}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 shadow-soft">
            <div className="flex items-center space-x-4">
              <div className="bg-accent/10 p-3 rounded-lg">
                <Shield className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-muted-foreground">Status</h3>
                <p className="text-2xl font-bold mt-1 text-accent">Healthy</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="appointments" className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-md">
            <TabsTrigger value="appointments">Appointments</TabsTrigger>
            <TabsTrigger value="doctors">Doctors</TabsTrigger>
            <TabsTrigger value="patients">Patients</TabsTrigger>
          </TabsList>

          {/* Appointments Tab */}
          <TabsContent value="appointments" className="mt-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-semibold">All Appointments</h2>
            </div>
            {loading ? (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground">Loading...</p>
              </Card>
            ) : appointments.length === 0 ? (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground">No appointments found.</p>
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
                        <p className="text-muted-foreground">
                          {apt.reason || "General Checkup"} with Dr. {apt.doctor.name} ({apt.doctor.specialization})
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                          {new Date(apt.appointmentDate).toLocaleString()}
                        </p>
                      </div>
                      <Select
                        value={apt.status}
                        onValueChange={(value) => handleStatusChange(apt.id, value)}
                      >
                        <SelectTrigger className="w-[140px]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Pending">Pending</SelectItem>
                          <SelectItem value="Confirmed">Confirmed</SelectItem>
                          <SelectItem value="Completed">Completed</SelectItem>
                          <SelectItem value="Cancelled">Cancelled</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Doctors Tab */}
          <TabsContent value="doctors" className="mt-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-semibold">Doctors</h2>
              <Dialog open={addDoctorOpen} onOpenChange={setAddDoctorOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Doctor
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add New Doctor</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleAddDoctor} className="space-y-4 mt-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={newDoctor.name}
                        onChange={(e) =>
                          setNewDoctor({ ...newDoctor, name: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={newDoctor.email}
                        onChange={(e) =>
                          setNewDoctor({ ...newDoctor, email: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="specialization">Specialization</Label>
                      <Select
                        value={newDoctor.specialization}
                        onValueChange={(value) =>
                          setNewDoctor({ ...newDoctor, specialization: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select specialization" />
                        </SelectTrigger>
                        <SelectContent>
                          {specializations.map((spec) => (
                            <SelectItem key={spec} value={spec}>
                              {spec}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="days">Available Days</Label>
                      <Input
                        id="days"
                        placeholder="Mon,Wed,Fri"
                        value={newDoctor.available_days}
                        onChange={(e) =>
                          setNewDoctor({ ...newDoctor, available_days: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <Input
                        id="password"
                        type="password"
                        value={newDoctor.password_hash}
                        onChange={(e) =>
                          setNewDoctor({ ...newDoctor, password_hash: e.target.value })
                        }
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full">
                      Add Doctor
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
            {loading ? (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground">Loading...</p>
              </Card>
            ) : doctors.length === 0 ? (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground">No doctors found.</p>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {doctors.map((doctor) => (
                  <Card key={doctor.id} className="p-6 shadow-soft">
                    <div className="flex items-start gap-4">
                      <div className="bg-primary/10 p-3 rounded-full">
                        <UserCheck className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">{doctor.name}</h3>
                        <Badge variant="outline" className="mt-1">
                          {doctor.specialization}
                        </Badge>
                        <div className="mt-3 space-y-1 text-sm text-muted-foreground">
                          <p className="flex items-center gap-2">
                            <Mail className="h-4 w-4" />
                            {doctor.email}
                          </p>
                          <p className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            {doctor.available_days}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Patients Tab */}
          <TabsContent value="patients" className="mt-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-semibold">Patients</h2>
            </div>
            {loading ? (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground">Loading...</p>
              </Card>
            ) : patients.length === 0 ? (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground">No patients found.</p>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {patients.map((patient) => (
                  <Card key={patient.id} className="p-6 shadow-soft">
                    <div className="flex items-start gap-4">
                      <div className="bg-secondary p-3 rounded-full">
                        <Users className="h-6 w-6 text-secondary-foreground" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">{patient.name}</h3>
                        <Badge variant="outline" className="mt-1">
                          {patient.gender}
                        </Badge>
                        <div className="mt-3 space-y-1 text-sm text-muted-foreground">
                          <p className="flex items-center gap-2">
                            <Mail className="h-4 w-4" />
                            {patient.email}
                          </p>
                          <p className="flex items-center gap-2">
                            <Phone className="h-4 w-4" />
                            {patient.phone}
                          </p>
                          <p className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            {new Date(patient.date_of_birth).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
