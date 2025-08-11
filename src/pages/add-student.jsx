import AddStudent from "../components/add-student";
import StudentList from "../components/student-list";
import Layout from "../components/layout/layout";

export default function AddStudentComp() {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Student Management</h1>
            <p className="text-white/70">Add and manage student records</p>
          </div>
          <AddStudent />
        </div>
        <StudentList />
      </div>
    </Layout>
  );
}
