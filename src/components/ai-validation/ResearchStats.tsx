import {
    MessageSquare,
    Users,
    Search,
    BarChart3
} from "lucide-react";

interface Props {
    report: any;
}

export default function ResearchStats({ report }: Props) {

    const stats = [

        {
            label: "Discussions",
            value: report.evidence.total_discussions,
            icon: MessageSquare
        },

        {
            label: "Communities",
            value: report.evidence.communities_found,
            icon: Users
        },

        {
            label: "Pain Points",
            value: report.evidence.pain_points_found,
            icon: Search
        },

        {
            label: "Sources",
            value:
                report.evidence.reddit_discussions +
                report.evidence.hackernews_discussions,
            icon: BarChart3
        }

    ];

    return (

        <div className="grid grid-cols-2 gap-6">

            {stats.map((item) => (

                <div
                    key={item.label}
                    className="rounded-3xl border border-white/10 bg-[#111113] p-7"
                >

                    <item.icon
                        className="mb-6 text-violet-400"
                    />

                    <h2 className="text-4xl font-bold text-white">
                        {item.value}
                    </h2>

                    <p className="mt-2 text-zinc-400">
                        {item.label}
                    </p>

                </div>

            ))}

        </div>

    );
}