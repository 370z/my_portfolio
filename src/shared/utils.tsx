

export function normalizeNewlines(text: string): string {
    return text.replace(/\\n/g, '\n').replace(/\n{2,}/g, '\n');
}


export function FormattedDescription({ text, className = '' }: { text: string; className?: string }) {
    const normalized = normalizeNewlines(text).trim();
    const lines = normalized.split('\n').map(l => l.trim()).filter(Boolean);

    const bulletLines: string[] = [];
    const introLines: string[] = [];

    for (const line of lines) {
        const isBullet = line.startsWith('- ') || line.startsWith('• ');
        if (isBullet) {
            bulletLines.push(line.replace(/^[-•]\s*/, ''));
        } else {
            if (bulletLines.length === 0) {
                // Before any bullet, accumulate as intro
                introLines.push(line);
            } else {
                // After bullets started, append to the last bullet (continuation line)
                bulletLines[bulletLines.length - 1] += ' ' + line;
            }
        }
    }

    if (bulletLines.length === 0) {
        return <p className={className}>{normalized}</p>;
    }

    return (
        <div className={className}>
            {introLines.length > 0 && (
                <p className="mb-3">{introLines.join(' ')}</p>
            )}
            <ul className="space-y-1.5">
                {bulletLines.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                        <span className="text-teal-400 mt-1.5 shrink-0 text-[6px]">●</span>
                        <span>{item}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
