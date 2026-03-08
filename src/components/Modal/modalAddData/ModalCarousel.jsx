import ModalForm from "../../reusable/ModalForm";
import { createCarousel } from "../../service/carouselApi";

const ModalAddCarousel = ({ onClose, onSuccess }) => {
   const handleSubmit = async (data) => {
     const formData = new FormData();
 
     Object.entries(data).forEach(([key, value]) =>
       formData.append(key, value)
     );
 
     await createCarousel(formData);
     onClose();
   };

  return (
    <ModalForm
      title="Tambah Carousel"
      onClose={onClose}
      onSubmit={handleSubmit}
      fields={[
        { name: "type", label: "type", type: "text" },
        { name: "img", label: "Gambar", type: "file" },
      ]}
    />
  );
};

export default ModalAddCarousel;
