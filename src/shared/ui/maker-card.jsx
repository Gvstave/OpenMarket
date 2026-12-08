import { Link } from "react-router-dom";
import SmartImage from "./smart-image";
import { getInitials } from "../../utils/format";

const MakerCard = ({ slug, name, rating, itemCount, images = [] }) => {
    return (
        <div className="rounded-lg border border-border bg-white p-5">
            <div className="mb-4 flex items-center gap-3">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary-background/10 font-semibold text-primary-background">
                    {getInitials(name)}
                </div>
                <div className="min-w-0 flex-1">
                    <h3 className="truncate font-semibold text-primary">{name}</h3>
                    <p className="text-xs text-secondary">
                        {rating ? `${rating.toFixed(1)} average rating, ` : ""}
                        {itemCount} {itemCount === 1 ? "item" : "items"}
                    </p>
                </div>
                <Link
                    to={`/seller-profile/${slug}`}
                    className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-primary hover:bg-slate-200"
                >
                    Visit
                </Link>
            </div>
            <div className="grid grid-cols-3 gap-2">
                {Array.from({ length: 3 }).map((_, index) => (
                    <SmartImage
                        key={index}
                        src={images[index]}
                        alt=""
                        className="aspect-square w-full rounded-md bg-slate-100 object-cover"
                    />
                ))}
            </div>
        </div>
    )
}

export default MakerCard;
