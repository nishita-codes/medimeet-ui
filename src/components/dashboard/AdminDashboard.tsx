import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { LogOut, Users, UserCheck, Shield } from "lucide-react";

const AdminDashboard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto space-y-8">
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

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6 shadow-soft">
            <div className="flex items-center space-x-4">
              <div className="bg-medical-blue-light p-3 rounded-lg">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Total Patients</h3>
                <p className="text-2xl font-bold mt-1">0</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 shadow-soft">
            <div className="flex items-center space-x-4">
              <div className="bg-medical-green-light p-3 rounded-lg">
                <UserCheck className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold">Total Doctors</h3>
                <p className="text-2xl font-bold mt-1">0</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 shadow-soft">
            <div className="flex items-center space-x-4">
              <div className="bg-medical-blue-light p-3 rounded-lg">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">System Status</h3>
                <p className="text-2xl font-bold mt-1 text-accent">Healthy</p>
              </div>
            </div>
          </Card>
        </div>

        <Card className="p-8 text-center">
          <p className="text-muted-foreground">
            Admin management tools coming soon
          </p>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
