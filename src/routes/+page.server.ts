export const load = async () => {
	const colors = (await fetch('https://xkcd.com/color/rgb.txt').then((res) => res.text()))
		.split('\n')
		.filter((line) => line.includes('\t#'))
		.map((line) => {
			const [name, hex] = line.split('\t');
			return { name, hex };
		});

	return { colors };
};
