export interface StatProps {
    title: string;
    value: number;
    is_currency?: boolean,
}
export const Stat = ({title, is_currency, value}: StatProps) => {
    return (
        <div className="flex flex-col gap-4 border rounded-md shadow-md p-4">
            <p className="text-black text-2xl font-medium">{title}</p>
            <small className="text-black text-lg font-normal">{is_currency ? `$${value}` : value}</small>
        </div>
    )
}