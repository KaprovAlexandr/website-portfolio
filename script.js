const lenis = new Lenis({
	duration: 1.2, // плавность
	smooth: true,
})

function raf(time) {
	lenis.raf(time)
	requestAnimationFrame(raf)
}

requestAnimationFrame(raf)
