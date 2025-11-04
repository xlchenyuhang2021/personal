"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

interface Position {
  x: number;
  y: number;
}

interface Enemy {
  x: number;
  y: number;
  speed: number;
}

interface Bullet {
  x: number;
  y: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

export default function GamePage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    const savedHighScore = localStorage.getItem("spaceShooterHighScore");
    if (savedHighScore) {
      setHighScore(parseInt(savedHighScore));
    }
  }, []);

  useEffect(() => {
    if (!isPlaying || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Game state
    const player: Position = { x: canvas.width / 2, y: canvas.height - 80 };
    const enemies: Enemy[] = [];
    const bullets: Bullet[] = [];
    const particles: Particle[] = [];
    let currentScore = 0;
    let animationId: number;
    let lastEnemySpawn = 0;
    let mouseX = player.x;

    // Event listeners
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
    };

    const handleClick = () => {
      if (isPlaying && !gameOver) {
        bullets.push({ x: player.x, y: player.y - 20 });
      }
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("click", handleClick);

    // Create explosion particles
    const createExplosion = (x: number, y: number, color: string) => {
      for (let i = 0; i < 15; i++) {
        const angle = (Math.PI * 2 * i) / 15;
        const speed = 2 + Math.random() * 3;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          color,
        });
      }
    };

    // Game loop
    const gameLoop = (timestamp: number) => {
      if (!ctx || gameOver) return;

      // Clear canvas with trail effect
      ctx.fillStyle = "rgba(10, 10, 30, 0.2)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update player position (smooth follow)
      player.x += (mouseX - player.x) * 0.1;
      player.x = Math.max(30, Math.min(canvas.width - 30, player.x));

      // Draw player (spaceship)
      ctx.save();
      ctx.translate(player.x, player.y);
      ctx.fillStyle = "#0071e3";
      ctx.beginPath();
      ctx.moveTo(0, -20);
      ctx.lineTo(-15, 15);
      ctx.lineTo(0, 10);
      ctx.lineTo(15, 15);
      ctx.closePath();
      ctx.fill();
      
      // Engine glow
      ctx.fillStyle = "#ff6b00";
      ctx.beginPath();
      ctx.arc(0, 15, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Spawn enemies
      if (timestamp - lastEnemySpawn > 1000) {
        enemies.push({
          x: Math.random() * (canvas.width - 40) + 20,
          y: -20,
          speed: 1 + Math.random() * 2 + currentScore * 0.01,
        });
        lastEnemySpawn = timestamp;
      }

      // Update and draw bullets
      for (let i = bullets.length - 1; i >= 0; i--) {
        const bullet = bullets[i];
        bullet.y -= 8;

        if (bullet.y < 0) {
          bullets.splice(i, 1);
          continue;
        }

        // Draw bullet
        ctx.fillStyle = "#00ff88";
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#00ff88";
        ctx.beginPath();
        ctx.arc(bullet.x, bullet.y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Update and draw enemies
      for (let i = enemies.length - 1; i >= 0; i--) {
        const enemy = enemies[i];
        enemy.y += enemy.speed;

        // Check collision with player
        const dx = enemy.x - player.x;
        const dy = enemy.y - player.y;
        if (Math.sqrt(dx * dx + dy * dy) < 30) {
          setGameOver(true);
          createExplosion(player.x, player.y, "#ff0000");
          if (currentScore > highScore) {
            setHighScore(currentScore);
            localStorage.setItem("spaceShooterHighScore", currentScore.toString());
          }
          return;
        }

        if (enemy.y > canvas.height) {
          enemies.splice(i, 1);
          continue;
        }

        // Check collision with bullets
        let hit = false;
        for (let j = bullets.length - 1; j >= 0; j--) {
          const bullet = bullets[j];
          const dx = bullet.x - enemy.x;
          const dy = bullet.y - enemy.y;
          if (Math.sqrt(dx * dx + dy * dy) < 20) {
            bullets.splice(j, 1);
            enemies.splice(i, 1);
            currentScore += 10;
            setScore(currentScore);
            createExplosion(enemy.x, enemy.y, "#ffaa00");
            hit = true;
            break;
          }
        }

        if (!hit) {
          // Draw enemy
          ctx.fillStyle = "#ff3366";
          ctx.shadowBlur = 15;
          ctx.shadowColor = "#ff3366";
          ctx.beginPath();
          ctx.arc(enemy.x, enemy.y, 15, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;

          // Enemy details
          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(enemy.x - 5, enemy.y - 3, 3, 0, Math.PI * 2);
          ctx.arc(enemy.x + 5, enemy.y - 3, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i];
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.life -= 0.02;

        if (particle.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = particle.life;
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // Draw stars background
      ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
      for (let i = 0; i < 50; i++) {
        const x = (i * 137.5) % canvas.width;
        const y = ((timestamp * 0.05 + i * 50) % canvas.height);
        ctx.fillRect(x, y, 1, 1);
      }

      animationId = requestAnimationFrame(gameLoop);
    };

    animationId = requestAnimationFrame(gameLoop);

    return () => {
      cancelAnimationFrame(animationId);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("click", handleClick);
    };
  }, [isPlaying, gameOver, highScore]);

  const startGame = () => {
    setIsPlaying(true);
    setGameOver(false);
    setScore(0);
  };

  const restartGame = () => {
    setGameOver(false);
    setScore(0);
  };

  return (
    <div className="game-page">
      <nav className="game-nav">
        <Link href="/" className="game-nav-back">
          ← 返回主页
        </Link>
        <div className="game-nav-title">🚀 太空射击</div>
      </nav>

      <div className="game-container">
        <div className="game-header">
          <div className="game-score">
            <span className="score-label">得分</span>
            <span className="score-value">{score}</span>
          </div>
          <div className="game-score">
            <span className="score-label">最高分</span>
            <span className="score-value">{highScore}</span>
          </div>
        </div>

        <div className="game-canvas-wrapper">
          <canvas
            ref={canvasRef}
            width={600}
            height={700}
            className="game-canvas"
          />
          
          {!isPlaying && !gameOver && (
            <div className="game-overlay">
              <h1 className="game-title">🚀 太空射击</h1>
              <p className="game-instructions">
                移动鼠标控制飞船
                <br />
                点击鼠标发射子弹
                <br />
                消灭敌人，获得高分！
              </p>
              <button onClick={startGame} className="game-button">
                开始游戏
              </button>
            </div>
          )}

          {gameOver && (
            <div className="game-overlay">
              <h1 className="game-over-title">游戏结束</h1>
              <p className="game-final-score">最终得分: {score}</p>
              {score > highScore && (
                <p className="game-new-record">🎉 新纪录！</p>
              )}
              <div className="game-buttons">
                <button onClick={restartGame} className="game-button">
                  再来一局
                </button>
                <Link href="/" className="game-button game-button-secondary">
                  返回主页
                </Link>
              </div>
            </div>
          )}
        </div>

        <div className="game-tips">
          <p>💡 小贴士：敌人速度会随着得分增加而变快！</p>
        </div>
      </div>
    </div>
  );
}

