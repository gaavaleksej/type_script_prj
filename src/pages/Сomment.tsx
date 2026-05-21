import { useState, useEffect } from "react";

interface IItem {
  id: number;
  author_name: string;
  desc: string;
}

const ItemCard = ({ author_name, desc }: { author_name: string; desc: string }) => (
  <div className="border p-4 rounded mb-2 bg-gray-50">
    <h3 className="font-bold">{author_name}</h3>
    {desc && <p className="text-sm text-gray-600">{desc}</p>}
  </div>
);

const ItemList = () => {
  const [items, setItems] = useState<IItem[]>([]);
  const [newAuthorName, setNewAuthorName] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoading(true);
        const response = await fetch("http://localhost:5000/api/reviews");
        if (!response.ok) throw new Error("Ошибка загрузки");
        const data: IItem[] = await response.json();
        setItems(data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };
    fetchReviews();
  }, []);

  const handleAdd = async () => {
    if (!newAuthorName.trim()) return;
    try {
      const response = await fetch("http://localhost:5000/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          author_name: newAuthorName,
          desc: newDesc,
        }),
      });
      if (!response.ok) throw new Error("ошибка");
      const createdReview: IItem = await response.json();
      setItems([...items, createdReview]);
      setNewAuthorName("");
      setNewDesc("");
      setIsModalOpen(false);
    } catch (err) {
      alert("Не удалось добавить отзыв: " + (err as Error).message);
    }
  };

  return (
    <div className="p-4 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Отзывы</h1>

      {loading && <p className="text-gray-500">Загрузка отзывов...</p>}
      {error && <p className="text-red-500">Ошибка: {error}</p>}

      {!loading && !error && (
        <>
          {items.map((item) => (
            <ItemCard key={item.id} author_name={item.author_name} desc={item.desc} />
          ))}
          <button
            className = "bg-gray-300 hover:bg-gray-400 text-black font-sans px-4 py-2 rounded transition"
            onClick={() => setIsModalOpen(true)}
          >
            Новый отзыв
          </button>
        </>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-96 shadow-lg">
            <h2 className="text-xl font-bold mb-4">Новый отзыв</h2>
            <div className="mb-3">
              <label className="block text-sm mb-1">Имя</label>
              <input
                className="border-2 border-gray-300 rounded px-3 py-2 w-full italic focus:outline-none focus:ring-0"
                placeholder="Имя"
                value={newAuthorName}
                onChange={(e) => setNewAuthorName(e.target.value)}
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm mb-1">Отзыв</label>
              <input
                className="border-2 border-gray-300 rounded px-3 py-2 w-full italic focus:outline-none focus:ring-0"
                placeholder="Отзыв"
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                className = "bg-gray-300 hover:bg-gray-400 text-black font-sans px-4 py-2 rounded transition"
                onClick={() => setIsModalOpen(false)}
              >
                Отмена
              </button>
              <button
                className = "bg-gray-300 hover:bg-gray-400 text-black font-sans px-4 py-2 rounded transition"
                onClick={handleAdd}
              >
                Добавить
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ItemList;