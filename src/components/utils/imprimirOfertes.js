// Genera el llistat d'ofertes de feina en una finestra nova i obre el diàleg d'impressió
// (des d'on es pot desar com a PDF). Substitueix l'antic PDF del backend, que sortia buit.

const escapeHtml = (text) =>
	String(text ?? "")
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");

const isEmpty = (html) => !html || String(html).replace(/<[^>]*>|&nbsp;|\s/g, "") === "";

const seccio = (titol, html) =>
	isEmpty(html) ? "" : `<h4>${titol}</h4><div class="html">${html}</div>`;

export default function imprimirOfertes(pages, logo) {
	const finestra = window.open("", "_blank");
	if (!finestra) return;

	const categories = (pages?.offer_categories || [])
		.map((categoria) => {
			const ofertes = (categoria?.job_offers || [])
				.map(
					(job) => `
					<article>
						<div class="cap">
							<h3>${escapeHtml(job?.name)}</h3>
							${job?.address ? `<span class="lloc">${escapeHtml(job.address)}</span>` : ""}
						</div>
						${job?.day ? `<p class="data">${escapeHtml(job.day)}</p>` : ""}
						${seccio("Descripció:", job?.description)}
						${seccio("Requisits:", job?.requirements)}
						${seccio("Contacte:", job?.contact)}
					</article>`
				)
				.join("");
			return `<section><h2>${escapeHtml(categoria?.name)}</h2>${ofertes}</section>`;
		})
		.join("");

	finestra.document.open();
	finestra.document.write(`<!doctype html>
<html lang="ca">
<head>
	<meta charset="utf-8">
	<title>ofertes-de-feina</title>
	<link href="https://fonts.googleapis.com/css?family=Montserrat:400,700,800&display=swap" rel="stylesheet">
	<style>
		@page { size: A4; margin: 15mm; }
		body { font-family: Montserrat, Arial, sans-serif; color: #575756; font-size: 11px; margin: 0; }
		header { text-align: center; margin-bottom: 24px; }
		header img { height: 40px; display: block; margin: 0 auto 10px; }
		h1 { color: #76a22f; font-size: 18px; margin: 0; text-transform: uppercase; }
		h2 { font-size: 13px; text-transform: uppercase; text-align: center; font-weight: 700; color: #1d1d1b;
			border-bottom: 2px solid #d1185a; padding-bottom: 6px; margin: 28px 0 12px; }
		article { border-bottom: 1px solid #d6d6d6; padding: 10px 0; break-inside: avoid; }
		.cap { display: flex; justify-content: space-between; gap: 16px; align-items: baseline; }
		h3 { font-size: 13px; font-weight: 800; color: #1d1d1b; margin: 0; }
		.lloc { white-space: nowrap; font-weight: 700; }
		.data { margin: 4px 0 0; }
		h4 { font-size: 11px; font-weight: 800; margin: 10px 0 2px; }
		.html p { margin: 2px 0; }
		.html ul { margin: 2px 0; padding-left: 18px; }
		a { color: #575756; word-break: break-all; }
		img { max-width: 100%; }
	</style>
</head>
<body>
	<header>
		${logo ? `<img src="${escapeHtml(logo)}" alt="Agència de Desenvolupament del Berguedà">` : ""}
		<h1>${escapeHtml(pages?.name || "Ofertes de feina")}</h1>
	</header>
	${categories}
</body>
</html>`);
	finestra.document.close();

	// Esperem que carreguin el logo i la tipografia abans d'imprimir
	const imprimir = () => {
		finestra.focus();
		finestra.print();
	};
	const fonts = finestra.document.fonts ? finestra.document.fonts.ready : Promise.resolve();
	const imatges = Array.from(finestra.document.images).map((img) =>
		img.complete ? Promise.resolve() : new Promise((resolve) => { img.onload = img.onerror = resolve; })
	);
	Promise.race([
		Promise.all([fonts, ...imatges]),
		new Promise((resolve) => setTimeout(resolve, 2000)),
	]).then(imprimir);
}
