const Badge = ({ children, tone = "red" }) => {
    const tones = {
        red: "bg-red-600 text-white",
        neutral: "bg-white text-primary border border-border",
    };

    return (
        <span className={`absolute left-3 top-3 z-10 rounded px-2 py-0.5 text-xs font-semibold ${tones[tone]}`}>
            {children}
        </span>
    )
}

export default Badge;
