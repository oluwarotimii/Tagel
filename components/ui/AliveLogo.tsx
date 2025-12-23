'use client'

import React, { useRef, useEffect, FC } from 'react'
import {
  motion,
  useAnimation,
  useMotionValue,
  useTransform,
  useSpring,
  useInView,
  useReducedMotion,
} from 'framer-motion'

const AliveLogo: FC = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const shouldReduceMotion = useReducedMotion()

  const pointerX = useMotionValue(100)
  const pointerY = useMotionValue(100)

  const rotateY = useTransform(pointerX, [0, 200], [12, -12])
  const rotateX = useTransform(pointerY, [0, 200], [-8, 8])

  const sRotateY = useSpring(rotateY, { stiffness: 300, damping: 30 })
  const sRotateX = useSpring(rotateX, { stiffness: 300, damping: 30 })

  const controls = useAnimation()

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    requestAnimationFrame(() => {
      pointerX.set(e.clientX - rect.left)
      pointerY.set(e.clientY - rect.top)
    })
  }

  const handleClick = async () => {
    if (shouldReduceMotion) return
    if (navigator.vibrate) {
      navigator.vibrate([10])
    }
    await controls.start({ scale: 0.95, transition: { duration: 0.08 } })
    controls.start({ scale: 1, transition: { type: 'spring', stiffness: 500, damping: 15 } })
  }

  const rayVariants = {
    hidden: { scaleY: 0, opacity: 0 },
    visible: (i: number) => ({
      scaleY: 1,
      opacity: 1,
      transition: {
        delay: i * 0.05,
        type: 'spring',
        stiffness: 140,
        damping: 14,
      },
    }),
  }

  const centerVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: 'spring', stiffness: 110, damping: 14, delay: 0.4 },
    },
  }

  useEffect(() => {
    if (isInView) {
      controls.start('visible')
    }
  }, [isInView, controls])

  return (
    <motion.div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        pointerX.set(100)
        pointerY.set(100)
      }}
      onClick={handleClick}
      className="w-full h-full cursor-pointer"
      style={{ perspective: '800px' }}
      role="img"
      aria-label="Interactive TAGE logo"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleClick()}
    >
      <motion.svg
        viewBox="0 0 200 200"
        className="w-full h-full"
        style={{ willChange: 'transform' }}
        initial="hidden"
        animate={controls}
      >
        <defs>
          <linearGradient id="green-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#008000' }} />
            <stop offset="100%" style={{ stopColor: '#00cc66' }} />
          </linearGradient>
          <linearGradient id="orange-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#FF8C00' }} />
            <stop offset="100%" style={{ stopColor: '#FFBB33' }} />
          </linearGradient>
          <filter id="glow-green">
            <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="rgba(0, 204, 102, 0.25)" />
          </filter>
          <filter id="glow-orange">
            <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="rgba(255, 140, 0, 0.18)" />
          </filter>
        </defs>

        <motion.g style={{ rotateX: sRotateX, rotateY: sRotateY, transformStyle: 'preserve-3d' }}>
          {[...Array(8)].map((_, i) => {
            const isDiagonal = i % 2 !== 0
            return (
              <motion.g
                key={i}
                x={100}
                y={100}
                rotate={i * 45}
                custom={i}
                variants={rayVariants}
                style={{ filter: `url(#glow-${isDiagonal ? 'orange' : 'green'})` }}
              >
                <rect
                  x="-2.5"
                  y="-70"
                  width="5"
                  height="40"
                  rx="2.5"
                  fill={`url(#${isDiagonal ? 'orange-gradient' : 'green-gradient'})`}
                />
              </motion.g>
            )
          })}

          <motion.g x={100} y={100} variants={centerVariants}>
            <motion.text
              textAnchor="middle"
              dy=".3em"
              fontSize="36"
              fontWeight="bold"
              fill="#064e2a"
              whileHover={{ scale: shouldReduceMotion ? 1 : 1.1 }}
            >
              TAGE
            </motion.text>
          </motion.g>
        </motion.g>
      </motion.svg>
    </motion.div>
  )
}

export default AliveLogo
