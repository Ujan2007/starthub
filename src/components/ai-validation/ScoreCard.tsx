interface Props {
    score: number;
}

export default function ScoreCard({ score }: Props) {
    return (

        <div className="rounded-3xl border border-white/10 bg-[#111113] p-8">

            <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                Demand Score
            </p>

            <div className="mt-10 flex justify-center">

                <div className="flex h-52 w-52 items-center justify-center rounded-full border-[12px] border-violet-500">

                    <div className="text-center">

                        <h2 className="text-6xl font-bold text-white">
                            {score}
                        </h2>

                        <p className="text-zinc-500">
                            /10
                        </p>

                    </div>

                </div>

            </div>

        </div>

    );
}