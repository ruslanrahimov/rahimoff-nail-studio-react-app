import { useEffect, useId, useRef } from "react";
import "./ServiceCategorySheet.css";

const ServiceCategorySheet = ({ filters, activeKey, onPick, onClose }) => {
	const dialogRef = useRef(null);
	const titleId = useId();

	useEffect(() => {
		const dialog = dialogRef.current;
		if (!dialog) return;

		if (!dialog.open) {
			dialog.showModal();
		}

		if (!("closedBy" in HTMLDialogElement.prototype)) {
			const isOutside = (e) => {
				const r = dialog.getBoundingClientRect();
				return (
					e.clientX < r.left ||
					e.clientX > r.right ||
					e.clientY < r.top ||
					e.clientY > r.bottom
				);
			};
			let pressedOutside = false;
			const onPointerDown = (e) => {
				pressedOutside = e.target === dialog && isOutside(e);
			};
			const onPointerUp = (e) => {
				if (pressedOutside && e.target === dialog && isOutside(e)) {
					dialog.close();
				}
				pressedOutside = false;
			};
			dialog.addEventListener("pointerdown", onPointerDown);
			dialog.addEventListener("pointerup", onPointerUp);
			return () => {
				dialog.removeEventListener("pointerdown", onPointerDown);
				dialog.removeEventListener("pointerup", onPointerUp);
			};
		}
	}, []);

	return (
		<dialog
			ref={dialogRef}
			{...{ closedby: "any" }}
			aria-labelledby={titleId}
			onClose={onClose}
			className="cat-sheet"
		>
			<div className="cat-sheet-header">
				<h1 id={titleId} className="cat-sheet-title">
					Kategori seçin
				</h1>
				<form method="dialog">
					<button
						type="submit"
						autoFocus
						aria-label="Kapat"
						className="cat-sheet-close"
					>
						✕
					</button>
				</form>
			</div>

			<div className="cat-sheet-list">
				{filters.map((f) => {
					const active = f.key === activeKey;
					return (
						<button
							key={f.key}
							type="button"
							onClick={() => onPick(f.key)}
							className={`cat-sheet-row ${active ? "active" : ""}`}
						>
							<span className="flex flex-col gap-[2px]">
								<span className="cat-sheet-row-label">{f.label}</span>
								<span className="cat-sheet-row-count">{f.count} hizmet</span>
							</span>
							{active && (
								<span className="cat-sheet-row-mark" aria-hidden="true">
									✓
								</span>
							)}
						</button>
					);
				})}
			</div>
		</dialog>
	);
};

export default ServiceCategorySheet;
