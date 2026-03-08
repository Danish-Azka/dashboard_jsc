import { createPengurus } from "../../service/pengurusApi";
import ModalForm from "../../reusable/ModalForm";

const ModalAddPengurus = ({ onClose, onSuccess }) => {
  const handleSubmit = async (data) => {
    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) =>
      formData.append(key, value)
    );

    await createPengurus(formData);
    onClose();
  };

  return (
    <ModalForm
      title="Tambah Pengurus"
      onClose={onClose}
      onSubmit={handleSubmit}
      fields={[
        { name: "Divisi", label: "Divisi", type: "text" },
        { name: "img", label: "Gambar", type: "file" },
        { name: "about", label: "Jobdesk", type: "text" },
      ]}
    />
  );
};

export default ModalAddPengurus;
