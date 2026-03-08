import ModalForm from "../../reusable/ModalForm";
import { createGallery } from "../../service/galleryApi";
const ModalGallery = ({ onClose, onSuccess }) => {
   const handleSubmit = async (data) => {
     const formData = new FormData();
 
     Object.entries(data).forEach(([key, value]) =>
       formData.append(key, value)
     );
 
     await createGallery(formData);
     onClose();
   };

  return (
    <ModalForm
      title="Tambah Blog"
      onClose={onClose}
      onSubmit={handleSubmit}
      fields={[
        { name: "judul", label: "judul", type: "text" },
        { name: "img", label: "Gambar", type: "file" },
        { name: "date", label: "date", type: "date" },
      ]}
    />
  );
};

export default ModalGallery;
