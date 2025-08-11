import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
} from "firebase/firestore";
import { db } from "../firebase";
import { useEffect, useState } from "react";
import { Trash, GraduationCap, User, Mail, Phone, Search } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function TrainerList() {
  const [trainers, setTrainers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  const init = async () => {
    const collectionRef = collection(db, "add-trainer");
    const q = query(collectionRef);
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const data = [];
      querySnapshot.forEach((doc) => {
        const combinedDataWithId = { ...doc.data(), id: doc?.id };
        data.push(combinedDataWithId);
      });
      setTrainers(data);
      setLoading(false);
    });
    return unsubscribe;
  };

  const deleteTrainer = async (id, name) => {
    try {
      const documentRef = doc(db, "add-trainer", id);
      await deleteDoc(documentRef);
      toast("Trainer deleted successfully!", {
        description: `${name} has been removed from the system.`,
      });
    } catch (error) {
      toast("Error deleting trainer", {
        description: error?.message,
      });
    }
  };

  const filteredTrainers = trainers.filter((trainer) =>
    trainer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    trainer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    trainer.phone.includes(searchTerm)
  );

  useEffect(() => {
    init();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 border-2 border-yellow-500/30 border-t-yellow-500 rounded-full animate-spin"></div>
          <span className="text-black">Loading trainers...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12  from-yellow-800 via-amber-700 to-orange-6 rounded-xl flex items-center justify-center shadow-lg">
            <GraduationCap className="w-6 h-6 text-black" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-black">Trainers</h2>
            <p className="text-black/70">Manage all registered trainers</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-black">{trainers.length}</div>
          <div className="text-black/70 text-sm">Total Trainers</div>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-black/50" />
        <Input
          placeholder="Search trainers by name, email, or phone..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 bg-white/10 border-white/20 text-black placeholder:text-black/50 focus:border-white/40 focus:ring-white/20"
        />
      </div>

      {/* Trainers Grid */}
      {filteredTrainers.length === 0 ? (
        <Card className="glass border-0">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <GraduationCap className="w-16 h-16 text-black/30 mb-4" />
            <h3 className="text-xl font-semibold text-black mb-2">
              {searchTerm ? "No trainers found" : "No trainers yet"}
            </h3>
            <p className="text-black/70 text-center">
              {searchTerm 
                ? "Try adjusting your search terms" 
                : "Add your first trainer to get started"
              }
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTrainers.map((trainer) => (
            <Card key={trainer.id} className="glass border-0 hover:shadow-xl transition-all duration-200 hover:scale-105">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-linear-to-r 500 to-pink-500 rounded-lg flex items-center justify-center">
                      <User className="w-5 h-5 text-black" />
                    </div>
                    <div>
                      <CardTitle className="text-black text-lg">{trainer.name}</CardTitle>
                      <CardDescription className="text-black/70">Trainer ID: {trainer.id.slice(-6)}</CardDescription>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteTrainer(trainer.id, trainer.name)}
                    className="text-red-400 hover:text-red-300 hover:bg-red-400/10"
                  >
                    <Trash className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 text-black/80">
                  <Mail className="w-4 h-4 text-black/50" />
                  <span className="text-sm">{trainer.email}</span>
                </div>
                <div className="flex items-center gap-3 text-black/80">
                  <Phone className="w-4 h-4 text-black/50" />
                  <span className="text-sm">{trainer.phone}</span>
                </div>
                {trainer.timestamp && (
                  <div className="text-xs text-black/50 pt-2 border-t border-white/10">
                    Added: {trainer.timestamp.toDate ? 
                      trainer.timestamp.toDate().toLocaleDateString() : 
                      new Date(trainer.timestamp).toLocaleDateString()
                    }
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default TrainerList;
