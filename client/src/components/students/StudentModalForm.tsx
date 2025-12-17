import { useEffect, useState } from "react";
import { addStudent, updateStudent } from "../../redux/slices/studentSlice";
import type { Student, StudentForm } from "../../redux/types/student";
import { useAppDispatch, useAppSelector } from "../../redux/hook";
import { toast } from "react-toastify";

type Props = {
  open: boolean;
  mode: "add" | "edit";
  student?: Student | null;
  onClose: () => void;
};

const emptyForm: StudentForm = {
  studentCode: "",
  name: "",
  birthday: "",
  classId: 0,
  gender: "",
  address: "",
  email: "",
};

export default function StudentModalForm({
  open,
  mode,
  student,
  onClose,
}: Props) {
  const [form, setForm] = useState<StudentForm>(emptyForm);

  const dispatch = useAppDispatch();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const students = useAppSelector((state) => state.students.list);
  const classes = useAppSelector((state) => state.classes.list);

  useEffect(() => {
    if (!open) return;

    if (mode === "edit" && student) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setForm({
        studentCode: student.studentCode,
        name: student.name,
        birthday: student.birthday,
        classId: student.classId,
        gender: student.gender,
        address: student.address,
        email: student.email,
      });
    }

    if (mode === "add") {
      setForm(emptyForm);
    }

    setErrors({});
  }, [open, mode, student]);

  // ================= VALIDATE =================
  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!form.studentCode.trim()) {
      newErrors.studentCode = "Mã sinh viên bắt buộc";
    } else if (
      mode === "add" &&
      students.some((s) => s.studentCode === form.studentCode)
    ) {
      newErrors.studentCode = "Mã sinh viên đã tồn tại";
    }

    if (!form.name.trim()) {
      newErrors.name = "Tên sinh viên bắt buộc";
    }

    if (!form.birthday) {
      newErrors.birthday = "Ngày sinh bắt buộc";
    } else if (new Date(form.birthday) > new Date()) {
      newErrors.birthday = "Ngày sinh không hợp lệ";
    }

    if (!form.classId) {
      newErrors.className = "Vui lòng chọn lớp";
    }

    if (!form.address.trim()) {
      newErrors.address = "Địa chỉ bắt buộc";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email bắt buộc";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Email không đúng định dạng";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  if (!open) return null;

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      if (mode === "add") {
        await dispatch(addStudent(form)).unwrap();
        toast.success("Thêm sinh viên thành công");
      } else {
        await dispatch(
          updateStudent({
            id: student!.id,
            data: form,
          })
        ).unwrap();
        toast.success("Cập nhật sinh viên thành công 🎉");
      }

      onClose();
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      toast.error("Thao tác thất bại ❌");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white w-[400px] p-6 rounded-lg">
        <h2 className="text-xl font-semibold mb-4">
          {mode === "add" ? "Thêm sinh viên" : "Sửa sinh viên"}
        </h2>

        <input
          value={form.studentCode}
          onChange={(e) => setForm({ ...form, studentCode: e.target.value })}
          placeholder="Mã sinh viên"
          className="w-full border p-2 mb-2"
        />
        {errors.studentCode && (
          <p className="text-red-500 text-sm mb-2">{errors.studentCode}</p>
        )}

        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Tên sinh viên"
          className="w-full border p-2 mb-2"
        />
        {errors.name && (
          <p className="text-red-500 text-sm mb-2">{errors.name}</p>
        )}

        <input
          type="date"
          value={form.birthday}
          onChange={(e) => setForm({ ...form, birthday: e.target.value })}
          className="w-full border p-2 mb-2"
        />
        {errors.birthday && (
          <p className="text-red-500 text-sm mb-2">{errors.birthday}</p>
        )}

        <select
          value={form.classId}
          onChange={(e) =>
            setForm({ ...form, classId: Number(e.target.value) })
          }
          className="w-full border p-2 mb-2"
        >
          <option value="">-- Chọn lớp --</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        {errors.className && (
          <p className="text-red-500 text-sm mb-2">{errors.className}</p>
        )}

        <input
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          placeholder="Địa chỉ"
          className="w-full border p-2 mb-2"
        />
        {errors.address && (
          <p className="text-red-500 text-sm mb-2">{errors.address}</p>
        )}

        <input
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="Email"
          className="w-full border p-2 mb-2"
        />
        {errors.email && (
          <p className="text-red-500 text-sm mb-3">{errors.email}</p>
        )}

        <div className="flex justify-end gap-3">
          <button onClick={onClose}>Huỷ</button>
          <button
            onClick={handleSubmit}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            {mode === "add" ? "Thêm" : "Cập nhật"}
          </button>
        </div>
      </div>
    </div>
  );
}
