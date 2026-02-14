'use client';

import { useEffect } from 'react';

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <html>
            <body className="flex flex-col items-center justify-center min-h-screen bg-[#1a2e1a] text-white">
                <h2 className="text-2xl font-bold mb-4">Something went wrong!</h2>
                <button
                    onClick={() => reset()}
                    className="bg-[#7cb342] hover:bg-[#7cb342] text-white px-4 py-2 rounded"
                >
                    Try again
                </button>
            </body>
        </html>
    );
}
