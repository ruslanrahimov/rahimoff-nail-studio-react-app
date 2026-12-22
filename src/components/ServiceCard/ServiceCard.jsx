import DurationBadge from "./../DurationBadge.jsx";
import { formatPrice, isNumericPrice } from "../../utils/formatPrice.js";
import "./ServiceCard.css";

const FONT = { fontFamily: "Manrope, sans-serif" };

const ServiceCard = ({ service, categoryLabel, categoryImage, getBookHref, onOpenDetail }) => {
	const { name, description, price, duration, details, photo } = service;
	const priceText = formatPrice(price);
	const numericPrice = isNumericPrice(price);
	const hasDetails = Boolean(details);
	const photoSrc = photo || categoryImage;

	return (
		<div className="service-card service-item">
			<div className="service-card-photo">
				<img
					src={photoSrc}
					alt={name}
					loading="lazy"
					decoding="async"
					width="1200"
					height="896"
					className="service-card-img"
				/>
				<span className="service-card-cat">{categoryLabel}</span>
			</div>

			<div className="service-card-body">
				<h3
					className="text-[16px] font-light uppercase text-[#2e2e2e] tracking-wide leading-[1.3]"
					style={FONT}
				>
					{name}
				</h3>

				{description && (
					<p className="text-[12.5px] text-[#666] leading-[1.5]" style={FONT}>
						{description}
					</p>
				)}

				{duration != null && (
					<div className="flex items-baseline gap-[10px]">
						<DurationBadge duration={duration} />
					</div>
				)}

				{priceText && (
					<div className="service-card-price-row">
						<span className="service-card-price-label">Fiyat</span>
						<span
							className={`service-card-price-value${numericPrice ? "" : " service-card-price-value--text"}`}
						>
							{priceText}
						</span>
					</div>
				)}

				<div className="service-card-buttons">
					<a
						href={getBookHref(service)}
						target="_blank"
						rel="noopener noreferrer"
						className="service-card-book-btn"
					>
						Randevu Al
					</a>
					{hasDetails && (
						<button
							type="button"
							className="service-card-detail-btn"
							onClick={() => onOpenDetail(service.id)}
						>
							Detay
						</button>
					)}
				</div>
			</div>
		</div>
	);
};

export default ServiceCard;
