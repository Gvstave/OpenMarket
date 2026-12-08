export default function StarRating({ value = 0, size = 18 }) {
    return (
        <span className="inline-flex text-amber-400" role="img" aria-label={`${value} out of 5 stars`}>
            {[1, 2, 3, 4, 5].map((star) => {
                const filled = value >= star - 0.5;
                const icon = value >= star ? "star" : value >= star - 0.5 ? "star_half" : "star";
                return (
                    <span
                        key={star}
                        aria-hidden="true"
                        style={{ fontSize: size }}
                        className={`material-symbols-outlined ${filled ? "icon-fill" : "text-border"}`}
                    >
                        {icon}
                    </span>
                );
            })}
        </span>
    );
}
