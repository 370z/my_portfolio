import { X } from 'lucide-react';
import { useEffect } from 'react';

interface ProjectPreviewModalProps {
    imageUrl: string;
    onClose: () => void;
}

export default function ProjectPreviewModal({ imageUrl, onClose }: ProjectPreviewModalProps) {
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', handleEsc);
            document.body.style.overflow = 'auto';
        };
    }, [onClose]);

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-300"
            onClick={onClose}
        >
            <div className="absolute inset-0 bg-black/80 backdrop-blur-xl"></div>

            <div
                className="relative max-w-5xl w-full max-h-[90vh] glass-card rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 z-10 p-3 bg-black/20 hover:bg-white/10 text-white rounded-full backdrop-blur-md border border-white/10 transition-all active:scale-90"
                >
                    <X size={20} />
                </button>

                <div className="w-full h-full p-4 sm:p-6 flex items-center justify-center">
                    <img
                        src={imageUrl}
                        alt="Project Preview"
                        className="max-w-full max-h-[80vh] object-contain rounded-xl shadow-lg"
                    />
                </div>
            </div>
        </div>
    );
}
