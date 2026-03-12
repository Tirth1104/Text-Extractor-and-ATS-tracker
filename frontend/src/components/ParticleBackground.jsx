import React, { useEffect, useRef } from 'react';

const ParticleBackground = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        const particles = [];
        const numParticles = 250; // Adjusted for a cleaner, balanced look

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                // Slightly larger base size for everything
                this.size = Math.random() * 3.5 + 1.5;
                this.speedX = (Math.random() * 2 - 1) * 0.4;
                this.speedY = (Math.random() * 2 - 1) * 0.4;

                // 25% chance to be a line, 75% chance to be a dot
                this.shape = Math.random() > 0.75 ? 'line' : 'circle';

                // If it's a line, length should be a bit larger and it needs an angle
                this.lineLength = this.shape === 'line' ? (Math.random() * 25 + 15) : 0;
                this.angle = Math.random() * Math.PI * 2; // Random rotation
                this.rotationSpeed = (Math.random() - 0.5) * 0.05;

                // Color palette mimicking the Antigravity blue/purple/pink dots
                const colors = ['#6366f1', '#a855f7', '#ec4899', '#3b82f6', '#8b5cf6'];
                this.color = colors[Math.floor(Math.random() * colors.length)];
                this.baseSize = this.size;
            }

            update(mouse) {
                this.x += this.speedX;
                this.y += this.speedY;
                this.angle += this.rotationSpeed; // Rotate the line over time

                // Bounce off edges
                if (this.x > canvas.width || this.x < 0) this.speedX *= -1;
                if (this.y > canvas.height || this.y < 0) this.speedY *= -1;


                if (mouse.x != null && mouse.y != null) {
                    const dx = mouse.x - this.x;
                    const dy = mouse.y - this.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    const maxDistance = 180;

                    if (distance < maxDistance) {
                        const force = (maxDistance - distance) / maxDistance;
                        const directionX = dx / distance;
                        const directionY = dy / distance;

                        // Pull towards mouse
                        this.x += directionX * force * 10;
                        this.y += directionY * force * 10;

                        // Slightly enlarge near mouse
                        this.size = this.baseSize + force * 2;
                    } else {
                        // Slowly return to base size
                        if (this.size > this.baseSize) this.size -= 0.1;
                    }
                } else {
                    if (this.size > this.baseSize) this.size -= 0.1;
                }
            }

            draw() {
                if (this.shape === 'circle') {
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                    ctx.fillStyle = this.color;
                    ctx.fill();
                } else if (this.shape === 'line') {
                    ctx.save();
                    ctx.translate(this.x, this.y);
                    ctx.rotate(this.angle);
                    ctx.beginPath();

                    // The line scales slightly with proximity to mouse (this.size)
                    const lineScale = this.size / this.baseSize;
                    const scaledLength = this.lineLength * lineScale;

                    ctx.moveTo(-scaledLength / 2, 0);
                    ctx.lineTo(scaledLength / 2, 0);
                    ctx.strokeStyle = this.color;
                    ctx.lineWidth = this.size * 0.8; // Thickness scales with proximity
                    ctx.lineCap = 'round';
                    ctx.stroke();
                    ctx.restore();
                }
            }
        }

        for (let i = 0; i < numParticles; i++) {
            particles.push(new Particle());
        }

        const mouse = { x: null, y: null };
        const handleMouseMove = (event) => {
            mouse.x = event.clientX;
            mouse.y = event.clientY;
        };
        const handleMouseLeave = () => {
            mouse.x = null;
            mouse.y = null;
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseleave', handleMouseLeave);

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update(mouse);
                p.draw();
            });
            animationFrameId = requestAnimationFrame(animate);
        };
        animate();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseleave', handleMouseLeave);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none z-0 mix-blend-multiply dark:mix-blend-screen opacity-60 dark:opacity-40 transition-opacity"
        />
    );
};

export default ParticleBackground;
