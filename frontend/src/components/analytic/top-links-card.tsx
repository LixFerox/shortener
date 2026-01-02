export function TopLinksCard({ position, link, text, clicks }: { position: number; link: string; text?: string; clicks?: number }) {
    return (
        <div className="flex items-center justify-between px-4">
            <div className="flex gap-4">
                <div className="bg-secondary px-4 py-2 rounded-md">
                    <p className="font-semibold">{position}</p>
                </div>
                <div>
                    <p className="text-sm font-medium">{link}</p>
                    <p className="text-sm text-muted-foreground">{text}</p>
                </div>
            </div>
            <div className="text-end">
                <p className="text-2xl font-semibold">{clicks}</p>
                <p className="text-sm text-muted-foreground">clicks</p>
            </div>
        </div>
    )
}