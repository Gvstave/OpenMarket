import PillButton from "../ui/pill-button"
import { CATEGORY_LIST } from "../../utils/category_list"

export default function CategoryPill() {
    return (
        <section className="overflow-x-auto scrollbar-hide">
            <div className="flex min-w-max gap-3 md:justify-center">
                {CATEGORY_LIST.map((category) => (
                    <PillButton
                        key={category.name}
                        bgColor={category.bgColor}
                        textColor={category.textColor}
                        icon={category.icon}
                        name={category.name}
                    />
                ))}
            </div>
        </section>
    )
}
