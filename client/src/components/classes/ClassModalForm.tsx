import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../redux/hook";
import { toast } from "react-toastify";
import { Input } from "../common/Input";
import type { Class, ClassForm } from "../../redux/types/class";
import { addClass, updateClass } from "../../redux/slices/classesSlice";

type Props = {
  open: boolean;
  mode: "add" | "edit";
  classData?: Class | null;
  onClose: () => void;
};

const emptyForm: ClassForm = {
  classCode: "",
  name: "",
  studentIds: [],
  teacherIds: [],
  status: "active",
};

export default function ClassModalForm({
  open,
  mode,
  classData,
  onClose,
}: Props) {
  const [form, setForm] = useState<ClassForm>(emptyForm);

  const dispatch = useAppDispatch();
  const [errors, setErrors] = useState<Record<string, string>>({});
  //   const teachers = useAppSelector((state) => state.teachers.list);
  const classes = useAppSelector((state) => state.classes.list);

  useEffect(() => {
    if (!open) return;

    if (mode === "edit" && classData) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setForm({
        classCode: classData.classCode,
        name: classData.name,
        studentIds: classData.studentIds,
        teacherIds: classData.teacherIds,
        status: classData.status,
      });
    }

    if (mode === "add") {
      setForm(emptyForm);
    }

    setErrors({});
  }, [open, mode, classData]);

  // ================= VALIDATE =================
  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!form.classCode.trim()) {
      newErrors.studentCode = "Mã lớp bắt buộc";
    } else if (
      mode === "add" &&
      classes.some((s) => s.classCode === form.classCode)
    ) {
      newErrors.teacherCode = "Mã lớp đã tồn tại";
    }

    if (!form.name.trim()) {
      newErrors.name = "Tên lớp bắt buộc";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  if (!open) return null;

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      if (mode === "add") {
        await dispatch(addClass(form)).unwrap();
        toast.success("Thêm giảng viên thành công");
      } else {
        await dispatch(
          updateClass({
            id: classData!.id,
            data: form,
          })
        ).unwrap();
        toast.success("Cập nhật lớp thành công 🎉");
      }

      onClose();
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      toast.error("Thao tác thất bại ❌");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-[520px] max-h-[90vh] overflow-y-auto p-6 rounded-xl">
        <h2 className="text-xl font-semibold mb-6 text-center">
          {mode === "add" ? "Thêm lớp học" : "Sửa lớp học"}
        </h2>

        {/* FORM 1 CỘT */}
        <div className="space-y-4">
          <Input
            label="Mã lớp"
            value={form.classCode}
            onChange={(v) => setForm({ ...form, classCode: v })}
            error={errors.teacherCode}
            disabled={mode === "edit"}
          />

          <Input
            label="Tên lớp"
            value={form.name}
            onChange={(v) => setForm({ ...form, name: v })}
            error={errors.name}
          />

          {/* Trạng thái */}
          <div>
            <p className="font-medium mb-1">Trạng thái</p>
            <select
              value={form.status}
              onChange={(e) =>
                setForm({
                  ...form,
                  status: e.target.value as "active" | "inactive",
                })
              }
              className="input"
            >
              <option value="active">Đang hoạt động</option>
              <option value="inactive">Ngừng hoạt động</option>
            </select>
          </div>

          {/* ACTION */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              onClick={onClose}
              className="px-4 py-2 border rounded hover:bg-gray-100"
            >
              Huỷ
            </button>
            <button
              onClick={handleSubmit}
              className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded"
            >
              {mode === "add" ? "Thêm" : "Cập nhật"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
