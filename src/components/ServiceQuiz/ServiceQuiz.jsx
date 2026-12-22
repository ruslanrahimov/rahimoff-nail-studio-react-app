import { useState } from "react";
import { tabContent } from "../../data/services.js";
import { formatPrice } from "../../utils/formatPrice.js";
import "./ServiceQuiz.css";

const allServices = Object.values(tabContent).flatMap((cat) =>
	cat.services.map((s) => ({ ...s, categoryImage: cat.image }))
);
const findService = (id) => allServices.find((s) => s.id === id);

const FLOW = {
	start: {
		step: 1,
		total: 3,
		q: "Hangi bölge için bakım planlıyorsunuz?",
		opts: [
			{ label: "El ve tırnak bakımı", next: "el_hedef" },
			{ label: "Ayak bakımı (Pedikür)", next: "ayak_hedef" },
		],
	},
	el_hedef: {
		step: 2,
		total: 3,
		q: "Nasıl bir sonuç tercih edersiniz?",
		opts: [
			{ label: "Ojesiz, doğal ve temiz görünüm", next: "el_dogal" },
			{ label: "2–3 hafta kalıcı renk ve güçlendirme", next: "el_kalici" },
			{ label: "Tırnak boyunu uzatmak (Protez)", next: "el_uzatma" },
			{
				label: "Mevcut jel / protez kaplamayı çıkartmak",
				result: "extra-remove-gel",
				reason: "Mevcut kaplamanız tırnak plağına zarar verilmeden nazikçe temizlenir ve nemlendirici bakımla tamamlanır.",
			},
		],
	},
	el_dogal: {
		step: 3,
		total: 3,
		q: "Hangi bakım protokolü size uygun?",
		opts: [
			{
				label: "Klasik manikür",
				result: "manicure-basic",
				reason: "Tırnak şekillendirme, kütikül temizliği ve doğal parlatma ile sade, bakımlı eller.",
			},
			{
				label: "Erkek manikürü (mat bitiş)",
				result: "manicure-men",
				reason: "Erkek el yapısına uygun tırnak ve et bakımı, doğal mat görünümle tamamlanır.",
			},
		],
	},
	el_kalici: {
		step: 3,
		total: 3,
		q: "Doğal tırnak yapınız nasıl?",
		opts: [
			{
				label: "Normal / sağlam — kalıcı renk istiyorum",
				result: "manicure-gel-guc-kalici",
				reason: "İnce jel katmanı tırnağınızı korur ve kalıcı ojenin 2–3 hafta pürüzsüz kalmasını sağlar.",
			},
			{
				label: "İnce, kırılgan veya soyulmaya eğilimli",
				result: "manicure-gel-guc-kalici",
				reason: "Jel güçlendirme katmanı kırılgan tırnakları destekler, kendi tırnağınızı sağlıklıca uzatmanıza yardımcı olur.",
			},
		],
	},
	el_uzatma: {
		step: 3,
		total: 3,
		q: "Uzatma işleminde önceliğiniz nedir?",
		opts: [
			{
				label: "Kişiye özel ince mimari ve doğal form (Jel)",
				result: "manicure-protez-jel",
				reason: "Kalıp üzerinde özel yapı jeliyle tırnak yapınıza tam uyum sağlayan dayanıklı mimari oluşturulur.",
			},
			{
				label: "Standart formda pratik uzatma (Tips)",
				result: "manicure-protez-tips",
				reason: "Hazır tips uçları ve jel sabitleme ile dengeli uzunluk ve simetrik form elde edilir.",
			},
		],
	},
	ayak_hedef: {
		step: 2,
		total: 3,
		q: "Ayak bakımında önceliğiniz nedir?",
		opts: [
			{
				label: "KANE pedikür + kalıcı oje (3–4 hafta kalıcılık)",
				result: "pedicure-kane-kalici-oje",
				reason: "Susuz KANE tekniğiyle detaylı ayak ve topuk bakımı yapılır, uzun ömürlü kalıcı oje ile tamamlanır.",
			},
			{ label: "Ojesiz, doğal KANE pedikür", next: "ayak_dogal" },
			{
				label: "Belirgin kuruluk ve sertleşmiş topuk bakımı",
				result: "pedicure-intensive",
				reason: "Yoğun kuruluk ve sertleşmiş cilt dokusuna özel planlanan detaylı estetik ayak bakımı.",
			},
		],
	},
	ayak_dogal: {
		step: 3,
		total: 3,
		q: "Hangi bakım protokolü size uygun?",
		opts: [
			{
				label: "KANE Pedikür (Ojesiz)",
				result: "pedicure-kane-basic",
				reason: "Özel kozmetik ürünlerle susuz yumuşatma, tırnak ve sertleşmiş cilt bakımı.",
			},
			{
				label: "Erkek Pedikürü",
				result: "pedicure-men",
				reason: "Erkek ayak yapısına özel geliştirilmiş, konforlu ve hijyenik bakım protokolü.",
			},
		],
	},
};

const ServiceQuiz = ({ getBookHref, onOpenDetail }) => {
	const [isOpen, setIsOpen] = useState(false);
	const [history, setHistory] = useState(["start"]);
	const [outcome, setOutcome] = useState(null);

	const currentNodeKey = history[history.length - 1];
	const node = FLOW[currentNodeKey];
	const result = outcome ? findService(outcome.serviceId) : null;
	const resultPrice = result ? formatPrice(result.price) : null;

	const handleSelect = (opt) => {
		if (opt.result) {
			setOutcome({ serviceId: opt.result, reason: opt.reason });
		} else if (opt.next) {
			setHistory((prev) => [...prev, opt.next]);
		}
	};

	const handleBack = () => {
		if (outcome) {
			setOutcome(null);
			return;
		}
		if (history.length > 1) {
			setHistory((prev) => prev.slice(0, -1));
		}
	};

	const handleReset = () => {
		setHistory(["start"]);
		setOutcome(null);
	};

	if (!isOpen) {
		return (
			<div className="service-quiz service-quiz--collapsed">
				<div className="service-quiz-collapsed-row">
					<div className="flex flex-col gap-[4px]">
						<span className="service-quiz-eyebrow">KARARSIZ MISINIZ? · 20 SANİYE</span>
						<h2 className="service-quiz-title">
							Size uygun işlemi birkaç soruda birlikte bulalım
						</h2>
					</div>
					<button
						type="button"
						onClick={() => setIsOpen(true)}
						className="service-quiz-start-btn"
					>
						Hizmet Bul <span aria-hidden="true">→</span>
					</button>
				</div>
			</div>
		);
	}

	const progressPercent = outcome ? 100 : Math.round((node.step / node.total) * 100);

	return (
		<div className="service-quiz">
			<div className="service-quiz-top">
				<span className="service-quiz-eyebrow">
					{outcome ? "SİZE ÖNERİMİZ" : `ADIM ${node.step} / ${node.total}`}
				</span>
				<button
					type="button"
					onClick={() => setIsOpen(false)}
					aria-label="Rehberi kapat"
					className="service-quiz-close"
				>
					✕
				</button>
			</div>

			<div className="service-quiz-progress" aria-hidden="true">
				<div
					className="service-quiz-progress-bar"
					style={{ width: `${progressPercent}%` }}
				/>
			</div>

			{!outcome && node && (
				<div className="flex flex-col gap-[16px]">
					<div className="service-quiz-question">{node.q}</div>
					<div className="service-quiz-options">
						{node.opts.map((o) => (
							<button
								key={o.label}
								type="button"
								className="service-quiz-option"
								onClick={() => handleSelect(o)}
							>
								{o.label}
							</button>
						))}
					</div>
					{history.length > 1 && (
						<button type="button" className="service-quiz-nav-btn" onClick={handleBack}>
							← Önceki soru
						</button>
					)}
				</div>
			)}

			{outcome && result && (
				<div className="service-quiz-result">
					{(result.photo || result.categoryImage) && (
						<img
							src={result.photo || result.categoryImage}
							alt={result.name}
							loading="lazy"
							decoding="async"
							className="service-quiz-result-img"
						/>
					)}
					<div className="flex flex-col gap-[10px] flex-1 min-w-0">
						<div className="service-quiz-result-name">{result.name}</div>
						<p className="service-quiz-reason">{outcome.reason}</p>
						{(resultPrice || result.duration) && (
							<div className="service-quiz-meta">
								{resultPrice && <span className="service-quiz-price">{resultPrice}</span>}
								{resultPrice && result.duration && <span aria-hidden="true">·</span>}
								{result.duration && <span>{result.duration}</span>}
							</div>
						)}
						<div className="service-quiz-actions">
							<a
								href={getBookHref(result)}
								target="_blank"
								rel="noopener noreferrer"
								className="service-quiz-book-btn"
							>
								Randevu Al
							</a>
							{result.details && (
								<button
									type="button"
									className="service-quiz-detail-btn"
									onClick={() => onOpenDetail(result.id)}
								>
									Detaylar
								</button>
							)}
						</div>
						<div className="flex items-center gap-[18px] pt-[4px]">
							<button type="button" className="service-quiz-nav-btn" onClick={handleBack}>
								← Önceki adım
							</button>
							<button type="button" className="service-quiz-nav-btn" onClick={handleReset}>
								Baştan başla
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	);
};

export default ServiceQuiz;
