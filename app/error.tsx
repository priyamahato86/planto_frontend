'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';

export default function Error({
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
        <div className="flex flex-col items-center justify-center min-h-screen bg-[#1a2e1a] text-white">
            <h2 className="text-2xl font-bold mb-4">Something went wrong!</h2>
            <Button
                onClick={() => reset()}
                className="bg-[#7cb342] hover:bg-[#7cb342] text-white"
            >
                Try again
            </Button>
        </div>
    );
}
