import ModalForm from "../../reusable/ModalForm";
import { createBlog } from "../../service/blogApi";
const ModalAddBlog = ({ onClose, onSuccess }) => {
   const handleSubmit = async (data) => {
     const formData = new FormData();
 
     Object.entries(data).forEach(([key, value]) =>
       formData.append(key, value)
     );
 
     await createBlog(formData);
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
        { name: "paper", label: "paper", type: "textarea" },
        { name: "date", label: "date", type: "date" },
      ]}
    />
  );
};

export default ModalAddBlog;
