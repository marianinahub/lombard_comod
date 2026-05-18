import { useState } from "react";
import { supabase } from "../../lib/supabase";
import "./AddProduct.css";

export default function AddProduct() {

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("used");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!image) {
      alert("Оберіть фото");
      return;
    }

    const fileName =
      `${Date.now()}-${image.name}`;

    const { error: uploadError } =
      await supabase.storage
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

    <section className="add-product-page">

      <div className="add-product-card">

        {/* HEADER */}

        <div className="add-header">

          <span className="add-label">
            Admin Panel
          </span>

          <h1>
            Додати товар
          </h1>

          <p>
            Завантажуйте техніку,
            ювелірні вироби та інші товари
            до магазину Комод.
          </p>

        </div>

        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="add-form"
        >

          <div className="form-group">

            <label>
              Назва товару
            </label>

            <input
              type="text"
              placeholder="iPhone 15 Pro Max"
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
            />

          </div>

          <div className="form-grid">

            <div className="form-group">

              <label>
                Ціна
              </label>

              <input
                type="number"
                placeholder="50000"
                value={price}
                onChange={(e) =>
                  setPrice(e.target.value)
                }
              />

            </div>

            <div className="form-group">

              <label>
                Стан
              </label>

              <select
                value={condition}
                onChange={(e) =>
                  setCondition(e.target.value)
                }
              >
                <option value="used">
                  Б/У
                </option>

                <option value="new">
                  Новий
                </option>

              </select>

            </div>

          </div>

          <div className="form-group">

            <label>
              Категорія
            </label>

            <select
  value={category}
  onChange={(e) =>
    setCategory(e.target.value)
  }
>

  <option value="">
    Оберіть категорію
  </option>

  <option value="tech">
    Техніка
  </option>

  <option value="gold">
    Золото
  </option>

  <option value="silver">
    Срібло
  </option>

</select>
          </div>

          <div className="form-group">

            <label>
              Опис товару
            </label>

            <textarea
              placeholder="Введіть опис товару..."
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
            />

          </div>

          <div className="form-group">

            <label>
              Фото товару
            </label>

            <input
  type="file"
  accept="image/*"
  className="file-input"
  onChange={(e) => {

    const file = e.target.files[0];

    setImage(file);

    if (file) {
      setPreview(
        URL.createObjectURL(file)
      );
    }

  }}
/>

          </div>

          <button
            type="submit"
            className="submit-btn"
          >
            Додати товар
          </button>

        </form>

      </div>

    </section>
  );
}