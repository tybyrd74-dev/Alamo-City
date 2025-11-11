import React from 'react'

type CardProps = React.HTMLAttributes<HTMLDivElement>

export function Card({ children, className = '', ...rest }: CardProps) {
  return (
    <div className={`rounded-lg p-6 ${className}`} {...rest}>
      {children}
    </div>
  )
}

export function CardHeader({ children }: { children: React.ReactNode }) {
  return <div className="mb-2">{children}</div>
}

export function CardTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="text-lg font-medium">{children}</h3>
}

export function CardContent({ children }: { children: React.ReactNode }) {
  return <div className="mt-2">{children}</div>
}

export function CardDescription({ children }: { children: React.ReactNode }) {
  return <p className="text-sm text-gray-600">{children}</p>
}
