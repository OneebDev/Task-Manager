import AddTrainer from "../components/add-trainer";
import TrainerList from "../components/trainer-list";
import Layout from "../components/layout/layout";

export default function AddTrainerComp() {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Trainer Management</h1>
            <p className="text-white/70">Add and manage trainer records</p>
          </div>
          <AddTrainer />
        </div>
        <TrainerList />
      </div>
    </Layout>
  );
}
