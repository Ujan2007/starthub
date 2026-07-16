interface Props {
    summary: string;
}

export default function SummaryCard({ summary }: Props) {

    return (

        <div className="rounded-3xl border border-white/10 bg-[#111113] p-8">

            <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                Executive Summary
            </p>

            <p className="mt-6 text-lg leading-8 text-zinc-300">
                {summary}
            </p>

        </div>

    );

}