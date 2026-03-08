import { createPrestasi } from "../../service/prestasiApi";
import ModalForm from "../../reusable/ModalForm";
const ModalAddPrestasi = ({ onClose }) => {
  const handleSubmit = async (data) => {
    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) =>
      formData.append(key, value)
    );

    await createPrestasi(formData);
    onClose();
  };

  return (
    <ModalForm
      title="Tambah Prestasi"
      onClose={onClose}
      onSubmit={handleSubmit}
      fields={[
        { name: "judul", label: "Judul", type: "text" },
        { name: "img", label: "Gambar", type: "file" },
        { name: "tanggal", label: "Tanggal", type: "text" },
        { name: "lokasi", label: "Lokasi", type: "text" },
        { name: "detail", label: "detail", type: "text" },
      ]}
    />
  );
};

export default ModalAddPrestasi;
