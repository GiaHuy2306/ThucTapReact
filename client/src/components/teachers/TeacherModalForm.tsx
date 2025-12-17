import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../redux/hook";
import { toast } from "react-toastify";
import type { Teacher, TeacherForm } from "../../redux/types/teacher";
import { addTeacher, updateTeacher } from "../../redux/slices/teacherSlice";

type Props = {
  open: boolean;
  mode: "add" | "edit";
  teacher?: Teacher | null;
  onClose: () => void;
};

const emptyForm: TeacherForm = {
  teacherCode: "",
  name: "",
  gender: "Nam",
  birthday: "",
  email: "",
  phone: "",
  address: "",
  subject: "",
  status: "active",
  classIds: [],
};

export default function TeacherModalForm({
  open,
  mode,
  teacher,
  onClose,
}: Props) {
  const [form, setForm] = useState<TeacherForm>(emptyForm);

  const dispatch = useAppDispatch();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const teachers = useAppSelector((state) => state.teachers.list);
  const classes = useAppSelector((state) => state.classes.list);

  useEffect(() => {
    if (!open) return;

    if (mode === "edit" && teacher) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setForm({
        teacherCode: teacher.teacherCode,
        name: teacher.name,
        gender: teacher.gender,
        birthday: teacher.birthday,
        email: teacher.email,
        phone: teacher.phone,
        address: teacher.address,
        subject: teacher.subject,
        status: teacher.status,
        classIds: teacher.classIds,
      });
    }

    if (mode === "add") {
      setForm(emptyForm);
    }

    setErrors({});
  }, [open, mode, teacher]);

  // ================= VALIDATE =================
  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!form.teacherCode.trim()) {
      newErrors.studentCode = "Mã sinh viên bắt buộc";
    } else if (
      mode === "add" &&
      teachers.some((s) => s.teacherCode === form.teacherCode)
    ) {
      newErrors.teacherCode = "Mã giảng viên đã tồn tại";
    }

    if (!form.name.trim()) {
      newErrors.name = "Tên giảng viên bắt buộc";
    }

    if (!form.birthday) {
      newErrors.birthday = "Ngày sinh bắt buộc";
    } else if (new Date(form.birthday) > new Date()) {
      newErrors.birthday = "Ngày sinh không hợp lệ";
    }

    if (form.classIds.length === 0) {
      newErrors.className = "Phải chọn ít nhất 1 lớp";
    }

    if (!form.address.trim()) {
      newErrors.address = "Địa chỉ bắt buộc";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email bắt buộc";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Email không đúng định dạng";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Số điện thoại bắt buộc";
    } else if (!/^\d{9,11}$/.test(form.phone)) {
      newErrors.phone = "Số điện thoại không hợp lệ";
    }

    if (!form.subject.trim()) {
      newErrors.subject = "Môn giảng dạy bắt buộc";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  if (!open) return null;

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      if (mode === "add") {
        await dispatch(addTeacher(form)).unwrap();
        toast.success("Thêm giảng viên thành công");
      } else {
        await dispatch(
          updateTeacher({
            id: teacher!.id,
            data: form,
          })
        ).unwrap();
        toast.success("Cập nhật giảng viên thành công 🎉");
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
          {mode === "add" ? "Thêm giảng viên" : "Sửa giảng viên"}
        </h2>

        <input
          value={form.teacherCode}
          onChange={(e) => setForm({ ...form, teacherCode: e.target.value })}
          placeholder="Mã giảng viên"
          className="w-full border p-2 mb-2"
        />
        {errors.teacherCode && (
          <p className="text-red-500 text-sm mb-2">{errors.teacherCode}</p>
        )}

        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Tên giảng viên"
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

        <div className="mb-3">
          <p className="font-medium mb-1">Lớp giảng dạy</p>

          {classes.map((c) => (
            <label key={c.id} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.classIds.includes(c.id)}
                onChange={(e) => {
                  const checked = e.target.checked;

                  setForm({
                    ...form,
                    classIds: checked
                      ? [...form.classIds, c.id]
                      : form.classIds.filter((id) => id !== c.id),
                  });
                }}
              />
              {c.name}
            </label>
          ))}
        </div>
        {errors.classes && (
          <p className="text-red-500 text-sm mb-2">{errors.classes}</p>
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

        <input
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          placeholder="Số điện thoại"
          className="w-full border p-2 mb-2"
        />
        {errors.phone && (
          <p className="text-red-500 text-sm mb-2">{errors.phone}</p>
        )}

        <input
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          placeholder="Môn giảng dạy"
          className="w-full border p-2 mb-2"
        />
        {errors.subject && (
          <p className="text-red-500 text-sm mb-2">{errors.subject}</p>
        )}

        <div className="mb-3">
          <p className="font-medium mb-1">Trạng thái</p>

          <select
            value={form.status}
            onChange={(e) =>
              setForm({
                ...form,
                status: e.target.value as "active" | "inactive",
              })
            }
            className="w-full border p-2"
          >
            <option value="active">Đang giảng dạy</option>
            <option value="inactive">Ngừng giảng dạy</option>
          </select>
        </div>

        <div className="mb-3">
          <p className="font-medium mb-1">Giới tính</p>

          <label className="mr-4">
            <input
              type="radio"
              checked={form.gender === "Nam"}
              onChange={() => setForm({ ...form, gender: "Nam" })}
            />{" "}
            Nam
          </label>

          <label>
            <input
              type="radio"
              checked={form.gender === "Nữ"}
              onChange={() => setForm({ ...form, gender: "Nữ" })}
            />{" "}
            Nữ
          </label>
        </div>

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
