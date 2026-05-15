import { useState } from "react";
import { supabase } from "../../lib/supabase";

export default function AddProduct() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("used");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) {
      alert("Оберіть фото");
      return;
    }

    const fileName = `${Date.now()}-${image.name}`;

    const { error: uploadError } = await supabase.storage
      .from("products")
      .upload(fileName, image);

    if (uploadError) {
      alert(uploadError.message);
      console.log(uploadError);
      return;
    }

    const {
      data: { publicUrl },
    } = supabase.storage
      .from("products")
      .getPublicUrl(fileName);

    const { error } = await supabase
      .from("products")
      .insert([
        {
          title,
          price: Number(price),
          category,
          condition,
          description,
          image: publicUrl,
        },
      ]);

    if (error) {
      alert(error.message);
      console.log(error);
      return;
    }

    alert("Товар додано 🔥");

    setTitle("");
    setPrice("");
    setCategory("");
    setCondition("used");
    setDescription("");
    setImage(null);
  };

  return (
    <div
      style={{
        padding: "120px 20px",
        maxWidth: "600px",
        margin: "0 auto",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px",
          color: "white",
        }}
      >
        Додати товар
      </h1>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        <input
          type="text"
          placeholder="Назва"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Ціна"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          type="text"
          placeholder="Категорія"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <textarea
          placeholder="Опис"
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
        />

        <select
          value={condition}
          onChange={(e) =>
            setCondition(e.target.value)
          }
        >
          <option value="used">Б/У</option>
          <option value="new">Новий</option>
        </select>

        <input
          type="file"
          accept="image/*"
          onChange={(e) =>
            setImage(e.target.files[0])
          }
        />

        <button type="submit">
          Додати товар
        </button>
      </form>
    </div>
  );
}