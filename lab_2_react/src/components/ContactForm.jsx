import { useState, useEffect } from "react";

export default function ContactForm() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsOpen(true);
        }, 60000);

        return () => clearTimeout(timer);
    }, []);

    if (!isOpen) {
        return null;
    }

    return (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 p-4">
            <div className="bg-white text-slate-900 w-full max-w-md p-6 rounded-2xl shadow-2xl">

                <h2 className="text-2xl font-bold mb-4">
                    Зворотний зв'язок
                </h2>

                <form
                    action="https://formspree.io/f/xgakqpek"
                    method="POST"
                    className="flex flex-col gap-3"
                >
                    <label htmlFor="name">
                        Ім'я
                    </label>

                    <input
                        id="name"
                        type="text"
                        name="name"
                        placeholder="Введіть ваше ім'я"
                        required
                        className="border rounded-lg p-3"
                    />

                    <label htmlFor="email">
                        Email
                    </label>

                    <input
                        id="email"
                        type="email"
                        name="email"
                        placeholder="Введіть Email"
                        required
                        className="border rounded-lg p-3"
                    />

                    <label htmlFor="phone">
                        Номер телефону
                    </label>

                    <input
                        id="phone"
                        type="tel"
                        name="phone"
                        placeholder="+380..."
                        className="border rounded-lg p-3"
                    />

                    <label htmlFor="message">
                        Повідомлення
                    </label>

                    <textarea
                        id="message"
                        name="message"
                        placeholder="Ваше повідомлення..."
                        required
                        rows="4"
                        className="border rounded-lg p-3"
                    />

                    <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg transition-colors"
                    >
                        Надіслати
                    </button>
                </form>

                <button
                    onClick={() => setIsOpen(false)}
                    className="mt-3 w-full bg-slate-200 hover:bg-slate-300 p-3 rounded-lg transition-colors"
                >
                    Закрити
                </button>

            </div>
        </div>
    );
}