import React, { useState, useEffect, useRef } from 'react'

const StatCounter = ({ value, label }) => {
    const [count, setCount] = useState(0)
    const countRef = useRef(null)
    const [isVisible, setIsVisible] = useState(false)

    // Extract numerical value and suffix (e.g., "450+" -> { num: 450, suffix: "+" })
    const numValue = parseInt(value.replace(/[^0-9]/g, ''))
    const suffix = value.replace(/[0-9]/g, '')

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true)
                } else {
                    // Reset to 0 when scrolling away to enable re-triggering
                    setIsVisible(false)
                    setCount(0)
                }
            },
            { threshold: 0.5 }
        )

        if (countRef.current) {
            observer.observe(countRef.current)
        }

        return () => observer.disconnect()
    }, [])

    useEffect(() => {
        if (!isVisible) return

        let start = 0
        const duration = 2000 // 2 seconds animation
        const increment = numValue / (duration / 16) // Approx 60fps

        const animate = () => {
            start += increment
            if (start < numValue) {
                setCount(Math.ceil(start))
                requestAnimationFrame(animate)
            } else {
                setCount(numValue)
            }
        }

        requestAnimationFrame(animate)
    }, [isVisible, numValue])

    return (
        <div className="stat-item reveal active" ref={countRef}>
            <div className="stat-card-inner">
                <h3>{count}{suffix}</h3>
                <p>{label}</p>
            </div>
        </div>
    )
}

export default StatCounter
