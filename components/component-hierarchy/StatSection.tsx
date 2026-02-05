import { Stat, StatProps } from "./Stat"

interface StatSectionProps {
    stats: StatProps[];
}

export const StatSection= ({stats}: StatSectionProps) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {
                stats.map((stat, index) => (
                    <Stat
                     key={index}
                     title={stat.title}
                     value={stat.value}
                     is_currency={stat.is_currency} />
                ))
            }
        </div>
    )
}


