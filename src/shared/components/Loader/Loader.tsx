import { LoaderCircle } from "lucide-react";

type Props = {
    message?: string;
};

export default function LoadingSpinner({
    message = "Loading...",
}: Props) {
    return (
        <div
            className="flex min-h-104 w-full flex-col items-center justify-center gap-4 px-4 py-14"
            role="status"
            aria-busy="true"
        >
            <LoaderCircle
                className="size-8 text-accent-text motion-safe:animate-spin"
                aria-hidden="true"
            />
            <p className="section-title">{message}</p>
        </div>
    );
}