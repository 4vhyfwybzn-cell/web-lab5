import { useState, useEffect } from "react";

export default function Reviews() {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts/5/comments")
            .then(response => {
                if (!response.ok) {
                    throw new Error("Помилка отримання даних");
                }

                return response.json();
            })
            .then(data => {
                setReviews(data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Помилка:", error);
                setLoading(false);
            });
    }, []);

    return (
        <section className="bg-white p-6 rounded-2xl shadow-xl">
            <h2 className="text-2xl font-bold mb-4">
                Відгуки
            </h2>

            {loading && <p>Завантаження відгуків...</p>}

            {!loading && reviews.length === 0 && (
                <p>Не вдалося завантажити відгуки.</p>
            )}

            <div className="flex flex-col gap-4">
                {reviews.map(review => (
                    <article
                        key={review.id}
                        className="border border-slate-200 rounded-xl p-4"
                    >
                        <h3 className="font-bold text-lg">
                            {review.name}
                        </h3>

                        <p className="text-blue-600 text-sm mb-2">
                            {review.email}
                        </p>

                        <p className="text-slate-700">
                            {review.body}
                        </p>
                    </article>
                ))}
            </div>
        </section>
    );
}