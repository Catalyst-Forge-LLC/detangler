// Drag the comb: strands behind it lie straight, strands ahead stay tangled.
// The menu changes the draft. The page is complete without this file; it opens with the comb part way through.
const scene = document.querySelector('.comb');
if (scene) {
	const slider = scene.querySelector('input');
	const strands = [...scene.querySelectorAll('.strand')];
	const link = scene.querySelector('.link');
	const reference = scene.querySelector('.ref textPath');
	const comb = scene.querySelector('.strands img');
	const message = scene.querySelector('.drag p');
	const lines = [...scene.querySelectorAll('textPath')];
	const menu = scene.querySelector('select');
	const drafts = JSON.parse(scene.dataset.drafts);
	const rows = [58, 140, 222, 304, 386];
	const sway = [2.6, 0.9, 3.1, -2.4, -2.1];
	let combed = false;

	const strand = (i, combX) => {
		let d = '';
		for (let x = 0; x <= 1500; x += 20) {
			const t = Math.max(0, Math.min(1, (x - combX) / 300));
			const loose = t * t * (3 - 2 * t);
			const wave = 52 * Math.sin(x / 118 + i * 1.9) + 27 * Math.sin(x / 57 + i * 2.7) + 40 * sway[i] * Math.sin(x / 260 + i);
			d += `${x ? 'L' : 'M'}${x} ${(rows[i] + loose * wave).toFixed(1)}`;
		}
		return d;
	};

	const write = () => {
		const draft = drafts[menu.value];
		lines.forEach((line, i) => { line.textContent = draft.lines[i]; });
		reference.textContent = combed ? draft.reference : draft.lines[0];
		message.textContent = combed ? draft.repaired : draft.broken;
	};

	const draw = () => {
		const combX = 150 + slider.value * 11.5;
		strands.forEach((path, i) => path.setAttribute('d', strand(i, combX)));
		comb.style.left = `${combX / 14.4}%`;
		const done = slider.value > 88;
		if (done === combed) return;
		combed = done;
		scene.classList.toggle('combed', done);
		link.setAttribute('d', `M104 46C40 46 40 ${done ? 292 : 128} 104 ${done ? 292 : 128}`);
		write();
	};
	slider.addEventListener('input', draw);
	menu.addEventListener('change', write);
	// On a phone the drawing is wider than the screen, so start with the comb near the right edge.
	if (matchMedia('(max-width: 40rem)').matches) slider.value = 62;
	write();
	draw();
}
