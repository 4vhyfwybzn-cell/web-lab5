import { useState, useEffect } from "react";

export default function Footer() {
    const [systemInfo, setSystemInfo] = useState({});

    useEffect(() => {
        const info = {
            browser: navigator.userAgent,
            platform: navigator.platform
        };

        localStorage.setItem("systemInfo", JSON.stringify(info));

        const savedInfo = JSON.parse(
            localStorage.getItem("systemInfo")
        );

        setSystemInfo(savedInfo);
    }, []);

    return (
        <footer className="flex flex-col gap-4 bg-slate-900 text-slate-300 p-6 rounded-2xl shadow-xl text-sm">

            <div className="flex flex-wrap justify-between items-center gap-4">
                <p>&copy; 2026 Маркіян Василишин. Всі права захищені.</p>

                <div className="flex gap-4">
                    <a
                        href="https://github.com"
                        className="hover:text-blue-400 transition-colors"
                    >
                        GitHub
                    </a>

                    <a
                        href="#"
                        className="hover:text-blue-400 transition-colors"
                    >
                        LinkedIn
                    </a>
                </div>
            </div>

            <div className="border-t border-slate-700 pt-4">
                <h3 className="font-bold text-white mb-2">
                    Системна інформація
                </h3>

                <p className="break-all">
                    <strong>Браузер:</strong> {systemInfo.browser}
                </p>

                <p>
                    <strong>Платформа:</strong> {systemInfo.platform}
                </p>
            </div>

        </footer>
    );
}