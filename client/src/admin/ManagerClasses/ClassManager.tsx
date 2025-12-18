import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../redux/hook";
import { fetchClasses, deleteClass } from "../../redux/slices/classesSlice";
import ClassModalForm from "../../components/classes/ClassModalForm";
import { toast } from "react-toastify";
import SideBarManager from "../../components/layout/SideBarManager";
import NavbarManagerClass from "../../components/classes/NavbarManagerClass";
import HeaderManagerClass from "../../components/classes/HeaderManagerClass";
import { ClassTable } from "../../components/classes/ClassTable";
import type { Class } from "../../redux/types/class";

export default function ClassManager() {
  const dispatch = useAppDispatch();
  const classes = useAppSelector((state) => state.classes.list);

  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [selectedClass, setSelectedClass] = useState<Class | null>(null);
  const [deleteClassTarget, setDeleteClassTarget] = useState<Class | null>(
    null
  );

  useEffect(() => {
    dispatch(fetchClasses());
  }, [dispatch]);

  const handleAdd = () => {
    setMode("add");
    setSelectedClass(null);
    setOpen(true);
  };

  const handleEdit = (cls: Class) => {
    setMode("edit");
    setSelectedClass(cls);
    setOpen(true);
  };

  const handleDelete = (cls: Class) => {
    setDeleteClassTarget(cls);
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* SIDEBAR */}
      <div className="w-64">
        <SideBarManager />
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col p-4 gap-6">
        {/* HEADER */}
        <HeaderManagerClass onAdd={handleAdd} />

        {/* NAVBAR */}
        <NavbarManagerClass />

        {/* CLASS TABLE */}
        <ClassTable onEdit={handleEdit} onDelete={handleDelete} />
        {/* MODAL FORM */}
        <ClassModalForm
          open={open}
          mode={mode}
          classData={selectedClass}
          onClose={() => setOpen(false)}
        />
      </div>
    </div>
  );
}
